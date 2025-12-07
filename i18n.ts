
import { Language, MotionLevel, CameraStyle } from './types';

export const translations = {
  vi: {
    title: "Veo 3 Prompt Generator",
    subtitle: "Biến hình ảnh tĩnh thành video sống động. Tải ảnh lên để AI tạo prompt chuyên nghiệp cho mô hình Veo.",
    step1: "1. ẢNH ĐẦU VÀO",
    step2: "CẤU HÌNH VIDEO",
    step3: "3. KẾT QUẢ",
    drag_drop: "Kéo thả ảnh hoặc nhấn để chọn",
    drag_sub: "Hỗ trợ JPG, PNG, WEBP",
    remove: "Xóa ảnh",
    config_header: "Cấu hình Video",
    motion: "Chuyển động",
    camera: "Góc máy (Camera)",
    extra: "Ghi chú thêm (Tùy chọn)",
    extra_holder: "Ví dụ: Ánh sáng cyber-punk, mưa rơi, slow motion...",
    btn_gen: "Tạo Prompt Ngay",
    btn_loading: "Đang phân tích...",
    result_prompt: "English Prompt (Tối ưu cho AI)",
    result_desc: "Mô tả ý tưởng",
    result_tech: "Thông số kỹ thuật gợi ý",
    copy: "Sao chép",
    copied: "Đã sao chép",
    footer: "© 2024 Veo 3 Prompt Generator. Powered by Gemini 2.5.",
    empty_state: "Kết quả sẽ hiển thị tại đây",
    loading_state: "Đang viết kịch bản hình ảnh...",
    error_generic: "Có lỗi xảy ra khi tạo prompt. Vui lòng thử lại.",
    error_gemini: "Không nhận được phản hồi từ Gemini.",
    theme_light: "Giao diện Sáng",
    theme_dark: "Giao diện Tối",
    
    // Options
    motions: {
      [MotionLevel.LOW]: 'Nhẹ nhàng',
      [MotionLevel.MEDIUM]: 'Vừa phải',
      [MotionLevel.HIGH]: 'Mạnh mẽ',
      [MotionLevel.CINEMATIC]: 'Điện ảnh'
    },
    cameras: {
      [CameraStyle.STATIC]: 'Tĩnh',
      [CameraStyle.PAN]: 'Pan (Quét ngang)',
      [CameraStyle.ZOOM]: 'Zoom (Phóng to/Thu nhỏ)',
      [CameraStyle.HANDHELD]: 'Cầm tay (Rung nhẹ)',
      [CameraStyle.DRONE]: 'Flycam'
    }
  },
  en: {
    title: "Veo 3 Prompt Generator",
    subtitle: "Turn static images into vivid videos. Upload an image to generate professional prompts for the Veo model.",
    step1: "1. INPUT IMAGE",
    step2: "VIDEO CONFIG",
    step3: "3. RESULT",
    drag_drop: "Drag & drop or click to upload",
    drag_sub: "Supports JPG, PNG, WEBP",
    remove: "Remove image",
    config_header: "Video Configuration",
    motion: "Motion Level",
    camera: "Camera Movement",
    extra: "Extra Notes (Optional)",
    extra_holder: "E.g., Cyberpunk lighting, rain, slow motion...",
    btn_gen: "Generate Prompt",
    btn_loading: "Analyzing...",
    result_prompt: "English Prompt (AI Optimized)",
    result_desc: "Idea Description",
    result_tech: "Technical Details",
    copy: "Copy",
    copied: "Copied",
    footer: "© 2024 Veo 3 Prompt Generator. Powered by Gemini 2.5.",
    empty_state: "Results will appear here",
    loading_state: "Drafting visual script...",
    error_generic: "An error occurred while generating the prompt. Please try again.",
    error_gemini: "No response from Gemini.",
    theme_light: "Light Mode",
    theme_dark: "Dark Mode",

    // Options
    motions: {
      [MotionLevel.LOW]: 'Low',
      [MotionLevel.MEDIUM]: 'Medium',
      [MotionLevel.HIGH]: 'High',
      [MotionLevel.CINEMATIC]: 'Cinematic'
    },
    cameras: {
      [CameraStyle.STATIC]: 'Static',
      [CameraStyle.PAN]: 'Pan',
      [CameraStyle.ZOOM]: 'Zoom',
      [CameraStyle.HANDHELD]: 'Handheld',
      [CameraStyle.DRONE]: 'Drone'
    }
  },
  zh: {
    title: "Veo 3 提示词生成器",
    subtitle: "将静态图片转化为生动的视频。上传图片，让 AI 为 Veo 模型生成专业的提示词。",
    step1: "1. 输入图片",
    step2: "视频配置",
    step3: "3. 结果",
    drag_drop: "拖放图片或点击上传",
    drag_sub: "支持 JPG, PNG, WEBP",
    remove: "删除图片",
    config_header: "视频配置",
    motion: "运动强度",
    camera: "运镜方式",
    extra: "额外备注 (可选)",
    extra_holder: "例如：赛博朋克灯光，下雨，慢动作...",
    btn_gen: "生成提示词",
    btn_loading: "分析中...",
    result_prompt: "英文提示词 (AI 优化)",
    result_desc: "创意描述",
    result_tech: "技术参数",
    copy: "复制",
    copied: "已复制",
    footer: "© 2024 Veo 3 Prompt Generator. 由 Gemini 2.5 提供支持。",
    empty_state: "结果将显示在这里",
    loading_state: "正在撰写视觉脚本...",
    error_generic: "生成提示词时出错。请重试。",
    error_gemini: "Gemini 没有响应。",
    theme_light: "亮色模式",
    theme_dark: "暗色模式",

    // Options
    motions: {
      [MotionLevel.LOW]: '轻微',
      [MotionLevel.MEDIUM]: '适中',
      [MotionLevel.HIGH]: '强烈',
      [MotionLevel.CINEMATIC]: '电影感'
    },
    cameras: {
      [CameraStyle.STATIC]: '静止',
      [CameraStyle.PAN]: '平移 (Pan)',
      [CameraStyle.ZOOM]: '变焦 (Zoom)',
      [CameraStyle.HANDHELD]: '手持 (轻微抖动)',
      [CameraStyle.DRONE]: '无人机 (航拍)'
    }
  }
};