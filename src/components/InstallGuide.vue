<template>
  <div class="space-y-3 flex flex-col justify-between flex-1">
    <template v-if="os === 'windows'">
      <div>
        <h4 class="text-xs sm:text-sm font-bold text-[#18181b]">
          Lưu ý cài đặt &amp; Vượt cảnh báo Windows Defender SmartScreen
        </h4>
        <p class="text-xs text-[#52525b] leading-relaxed text-pretty mt-1">
          Ứng dụng phi lợi nhuận cho sinh viên, chưa mua chứng chỉ số Microsoft
          EV ($400+/năm) nên SmartScreen sẽ hiện cảnh báo phòng ngừa. Toàn bộ
          mã nguồn được công khai minh bạch trên GitHub để mọi người cùng kiểm
          chứng.
        </p>
      </div>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1 flex-1 items-stretch"
      >
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >1</span
            >
            <span>Màn hình SmartScreen</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Nếu thấy thông báo <em>"Windows protected your PC"</em>, hãy bấm
            dòng gạch chân <strong>"More info"</strong> (Thông tin khác).
          </p>
        </div>
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >2</span
            >
            <span>Xác nhận khởi chạy</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Bấm nút <strong>"Run anyway"</strong> (Vẫn chạy) ở góc dưới để bắt
            đầu sử dụng phần mềm.
          </p>
        </div>
      </div>
    </template>

    <template v-else-if="os === 'macos'">
      <div>
        <h4 class="text-xs sm:text-sm font-bold text-[#18181b]">
          Lưu ý khi mở ứng dụng lần đầu trên macOS
        </h4>
        <p class="text-xs text-[#52525b] leading-relaxed text-pretty mt-1">
          Do phần mềm phi lợi nhuận chưa mua chứng chỉ Apple Developer
          ($99/năm), macOS có thể hiển thị cảnh báo nhà phát triển chưa xác
          minh. Bạn mở app rất dễ dàng theo 2 cách:
        </p>
      </div>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1 flex-1 items-stretch"
      >
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >1</span
            >
            <span>Mở nhanh qua chuột phải</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Giữ phím <strong>Control</strong> &rarr; nhấp chuột vào file ứng
            dụng &rarr; chọn <strong>Open</strong> &rarr; bấm xác nhận
            <strong>Open</strong> ở hộp thoại hiện ra.
          </p>
        </div>
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >2</span
            >
            <span>Mở trong Cài đặt</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Vào <strong>System Settings (Cài đặt)</strong> &rarr;
            <strong>Privacy &amp; Security (Bảo mật)</strong> &rarr; cuộn
            xuống bấm <strong>Open Anyway (Vẫn mở)</strong>.
          </p>
        </div>
      </div>
    </template>

    <template v-else-if="os === 'linux'">
      <div>
        <h4 class="text-xs sm:text-sm font-bold text-[#18181b]">
          Cấp quyền thực thi &amp; Cài đặt FUSE trên Linux
        </h4>
        <p class="text-xs text-[#52525b] leading-relaxed text-pretty mt-1">
          Linux mặc định không tự cấp quyền chạy cho file tải từ Internet;
          Ubuntu 22.04+ cần FUSE 2 để chạy AppImage:
        </p>
      </div>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1 flex-1 items-stretch"
      >
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >1</span
            >
            <span>Cấp quyền thực thi</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Chuột phải &rarr; Properties &rarr; Permissions &rarr; Cho phép
            chạy, hoặc:
            <code
              class="text-[#18181b] font-mono bg-[#f4f4f5] px-1 py-0.5 rounded text-[11px]"
              >chmod +x *.AppImage</code
            >.
          </p>
        </div>
        <div
          class="p-3.5 rounded-lg bg-white border border-[#e4e4e7] space-y-1 flex-1 flex flex-col justify-start"
        >
          <div class="font-semibold text-[#18181b] flex items-center gap-1.5">
            <span
              class="w-4 h-4 rounded-full bg-[#e4e4e7] text-[#18181b] flex items-center justify-center text-[11px] font-bold shrink-0"
              >2</span
            >
            <span>Cài thư viện FUSE</span>
          </div>
          <p class="text-[#71717a] text-[11px] leading-relaxed pl-5.5 text-pretty">
            Nếu nhấp đúp không mở, mở Terminal chạy:
            <code
              class="text-[#18181b] font-mono bg-[#f4f4f5] px-1 py-0.5 rounded text-[11px]"
              >sudo apt install libfuse2</code
            >.
          </p>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  os: {
    type: String,
    required: true,
    validator: (value) => ["windows", "macos", "linux"].includes(value),
  },
});
</script>
