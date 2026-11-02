# 举报附件测试素材

这些文件只供本轮正常执行准备，不定义业务格式、大小、分辨率、时长或排序规则。本轮未向 App 上传素材、提交举报或执行业务断言。

| 数据别名 | 实际文件 |
| --- | --- |
| 图片A | work/liveshow-regenerate-261015-001/user/test-data/image-A.png |
| 图片B | work/liveshow-regenerate-261015-001/user/test-data/image-B.png |
| 图片C | work/liveshow-regenerate-261015-001/user/test-data/image-C.png |
| 图片D | work/liveshow-regenerate-261015-001/user/test-data/report-attachments/image-D.png |
| 视频A | work/liveshow-regenerate-261015-001/user/test-data/report-attachments/video-A.mp4 |
| 视频B | work/liveshow-regenerate-261015-001/user/test-data/report-attachments/video-B.mp4 |
| 视频C | work/liveshow-regenerate-261015-001/user/test-data/report-attachments/video-C.mp4 |

图片均已进行 PNG 解码检查。三个视频由本机 AVFoundation 生成，为不同画面的 H.264 MP4，每个320×240、1秒；已由 AVAssetReader 实际解码，每个读取10帧。解码记录见 video-material-verification.json。这些尺寸和时长只是本次素材参数，不是业务限制；解码成功不代表已通过 App 上传测试。

观众已登录，当前举报对象为正在直播且可举报的真实测试场次。分别使用三图、两图一视频、三视频组合，按用例从文件选择器上传对应素材，核对已选凭证集合；需求只要求展示已选凭证，不据此断言其唯一排列顺序。

删除补入场景先正常选入图片A、视频B、图片C，再删除视频B并补入图片D。容量上限场景准备同样三件，再尝试添加图片D，核对已选数量仍为3；不强行要求添加入口必须禁用或隐藏。只准备本条所需素材，不把所有文件同时加入一条举报。
