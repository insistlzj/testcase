import Foundation
import AVFoundation
import CoreVideo
let url=URL(fileURLWithPath:CommandLine.arguments[1])
let writer=try AVAssetWriter(outputURL:url,fileType:.mp4)
let input=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:128,AVVideoHeightKey:128])
let adaptor=AVAssetWriterInputPixelBufferAdaptor(assetWriterInput:input,sourcePixelBufferAttributes:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_32ARGB,kCVPixelBufferWidthKey as String:128,kCVPixelBufferHeightKey as String:128])
writer.add(input)
guard writer.startWriting() else {throw writer.error!}
writer.startSession(atSourceTime:.zero)
for n in 0..<12 {
 while !input.isReadyForMoreMediaData {Thread.sleep(forTimeInterval:0.01)}
 var buffer:CVPixelBuffer?
 CVPixelBufferCreate(kCFAllocatorDefault,128,128,kCVPixelFormatType_32ARGB,nil,&buffer)
 let b=buffer!;CVPixelBufferLockBaseAddress(b,[])
 let bytes=CVPixelBufferGetBaseAddress(b)!.assumingMemoryBound(to:UInt8.self),stride=CVPixelBufferGetBytesPerRow(b)
 for y in 0..<128 {for x in 0..<128 {let i=y*stride+x*4;bytes[i]=255;bytes[i+1]=UInt8(30+n*15);bytes[i+2]=UInt8(x);bytes[i+3]=UInt8(y)}}
 CVPixelBufferUnlockBaseAddress(b,[])
 guard adaptor.append(b,withPresentationTime:CMTime(value:Int64(n),timescale:12)) else {throw writer.error!}
}
input.markAsFinished()
let group=DispatchGroup();group.enter();writer.finishWriting{group.leave()}
guard group.wait(timeout: .now() + 30) == .success else {fatalError("Video fixture timed out")}
guard writer.status == .completed else {throw writer.error!}
print("Created one-second H.264 test video")
