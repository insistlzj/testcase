import Foundation
import AVFoundation
import CoreVideo
import CoreMedia

let outputDirectory = URL(fileURLWithPath: "work/liveshow-regenerate-261015-001/user/test-data/report-attachments")
try FileManager.default.createDirectory(at: outputDirectory, withIntermediateDirectories: true)
func createVideo(_ name: String, variant: Int) async throws -> [String: Any] {
    let url = outputDirectory.appendingPathComponent(name)
    guard !FileManager.default.fileExists(atPath: url.path) else { throw NSError(domain: "Fixture", code: 1, userInfo: [NSLocalizedDescriptionKey: "Refuse to overwrite existing material"]) }
    let writer = try AVAssetWriter(outputURL: url, fileType: .mp4)
    let input = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: 320, AVVideoHeightKey: 240, AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 200000, AVVideoExpectedSourceFrameRateKey: 10]])
    input.expectsMediaDataInRealTime = false
    let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32ARGB, kCVPixelBufferWidthKey as String: 320, kCVPixelBufferHeightKey as String: 240])
    guard writer.canAdd(input) else { throw NSError(domain: "Fixture", code: 2) }
    writer.add(input)
    guard writer.startWriting() else { throw writer.error ?? NSError(domain: "Fixture", code: 3) }
    writer.startSession(atSourceTime: .zero)
    for frame in 0..<10 {
        let deadline = Date().addingTimeInterval(20)
        while !input.isReadyForMoreMediaData {
            guard Date() < deadline else { throw NSError(domain: "Fixture", code: 4) }
            try await Task.sleep(nanoseconds: 1_000_000)
        }
        var optionalBuffer: CVPixelBuffer?
        guard CVPixelBufferCreate(kCFAllocatorDefault, 320, 240, kCVPixelFormatType_32ARGB, nil, &optionalBuffer) == kCVReturnSuccess, let buffer = optionalBuffer else { throw NSError(domain: "Fixture", code: 5) }
        CVPixelBufferLockBaseAddress(buffer, [])
        let bytes = CVPixelBufferGetBaseAddress(buffer)!.assumingMemoryBound(to: UInt8.self)
        let stride = CVPixelBufferGetBytesPerRow(buffer)
        for y in 0..<240 { for x in 0..<320 {
            let offset = y * stride + x * 4
            bytes[offset] = 255
            bytes[offset + 1] = UInt8((variant * 60 + frame * 8 + x / 8) % 256)
            bytes[offset + 2] = UInt8((variant * 25 + y / 2) % 256)
            bytes[offset + 3] = UInt8((200 - variant * 30 + frame * 3) % 256)
        } }
        let appended = adaptor.append(buffer, withPresentationTime: CMTime(value: Int64(frame), timescale: 10))
        CVPixelBufferUnlockBaseAddress(buffer, [])
        guard appended else { throw writer.error ?? NSError(domain: "Fixture", code: 6) }
    }
    input.markAsFinished()
    await writer.finishWriting()
    guard writer.status == .completed else { throw writer.error ?? NSError(domain: "Fixture", code: 7) }
    let asset = AVURLAsset(url: url)
    let tracks = try await asset.loadTracks(withMediaType: .video)
    guard tracks.count == 1 else { throw NSError(domain: "Fixture", code: 8) }
    let size = try await tracks[0].load(.naturalSize)
    let duration = try await asset.load(.duration)
    let reader = try AVAssetReader(asset: asset)
    let output = AVAssetReaderTrackOutput(track: tracks[0], outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
    reader.add(output)
    guard reader.startReading() else { throw reader.error ?? NSError(domain: "Fixture", code: 9) }
    var decodedFrames = 0
    while let sample = output.copyNextSampleBuffer() {
        guard CMSampleBufferGetImageBuffer(sample) != nil else { throw NSError(domain: "Fixture", code: 10) }
        decodedFrames += 1
    }
    guard reader.status == .completed && decodedFrames == 10 else { throw reader.error ?? NSError(domain: "Fixture", code: 11) }
    return ["文件": name, "编码": "H.264 MP4", "宽度": Int(size.width), "高度": Int(size.height), "时长秒": CMTimeGetSeconds(duration), "实际解码帧数": decodedFrames, "素材解码检查": "通过", "业务用例执行": "未测"]
}
var results: [[String: Any]] = []
for (index, name) in ["video-A.mp4", "video-B.mp4", "video-C.mp4"].enumerated() {
    results.append(try await createVideo(name, variant: index + 1))
}
let record: [String: Any] = ["用途": "仅验证本轮生成的视频测试素材，不定义业务规则，不证明业务用例已执行", "素材": results]
let data = try JSONSerialization.data(withJSONObject: record, options: [.prettyPrinted, .sortedKeys])
try data.write(to: outputDirectory.appendingPathComponent("video-material-verification.json"), options: .withoutOverwriting)
print(String(data: data, encoding: .utf8)!)
