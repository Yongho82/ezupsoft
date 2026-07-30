// FIX: Export the HTML content as a string constant to prevent TypeScript parsing errors.
export const initialHtmlKo = `<!DOCTYPE html>
<html lang="ko"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>라이브 HTML 스튜디오 프레젠테이션</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&amp;display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<style>
    /* Global Styles */
    html, body {
        overflow: hidden !important; /* Prevent internal scrollbars; scrolling is handled by the parent frame */
        margin: 0;
        padding: 0;
        background-color: #f1f5f9;
        font-family: 'Noto Sans KR', system-ui, sans-serif;
    }
    .slide-container {
        position: relative;
        width: 1920px;
        height: 1200px;
        background: linear-gradient(135deg, #F8FAFC 0%, #EEF2F6 50%, #E0E7FF 100%);
        box-shadow: 0 20px 50px rgba(11, 31, 58, 0.08);
        overflow: hidden;
        border-radius: 16px;
        margin: 40px auto;
    }
    /* Subtle background grid pattern for tech look */
    .slide-container::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: 
            linear-gradient(to right, rgba(99, 102, 241, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
        background-size: 50px 50px;
        pointer-events: none;
        z-index: 1;
    }
    .slide-container * { margin: 0; padding: 0; box-sizing: border-box; }
</style>
</head>
<body>
    <!-- SLIDE 1: BKSOFT Live HTML Studio Key Features -->
    <div class="slide-container" style="position: relative; width: 1920px; height: 1200px; background: linear-gradient(135deg, #F8FAFC 0%, #EEF2F6 50%, #E0E7FF 100%); box-shadow: 0 20px 50px rgba(11, 31, 58, 0.08); overflow: hidden; border-radius: 16px; margin: 40px auto;">
      
      <!-- Ambient Blur Decorative Blobs (Background) -->
      <div style="position: absolute; right: -200px; top: -150px; width: 750px; height: 750px; border-radius: 50%; background: radial-gradient(circle, rgba(58, 102, 184, 0.15) 0%, rgba(255, 255, 255, 0) 70%); pointer-events: none; z-index: 1;"></div>
      <div style="position: absolute; left: -150px; bottom: -150px; width: 650px; height: 650px; border-radius: 50%; background: radial-gradient(circle, rgba(176, 138, 62, 0.1) 0%, rgba(255, 255, 255, 0) 70%); pointer-events: none; z-index: 1;"></div>
      
      <!-- Brand Header -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; top: 60px; font-size: 18px; font-weight: 700; color: #3A66B8; letter-spacing: 4px; z-index: 2;">
        LIVE HTML STUDIO
      </div>
      <div data-object="true" data-object-type="textbox" style="position: absolute; right: 100px; top: 60px; text-align: right; font-size: 16px; color: #64748B; letter-spacing: 1px; z-index: 2;">
        PRODUCT KEY FEATURES
      </div>

      <!-- Left Column -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; top: 180px; width: 750px; z-index: 2;">
        <span style="font-size: 18px; font-weight: 700; color: #B08A3E; letter-spacing: 2px;">01 . OVERVIEW</span>
        <h1 style="font-size: 64px; font-weight: 900; color: #0B1F3A; line-height: 1.25; margin-top: 15px; margin-bottom: 25px;">
          웹 디자인과 퍼블리싱을<br>
          <span style="color: #3A66B8;">한 번에, 더 직관적으로</span>
        </h1>
        <div style="width: 80px; height: 5px; background: #B08A3E; margin-bottom: 30px;"></div>
        <p style="font-size: 24px; color: #475569; line-height: 1.6; font-weight: 400;">
          코드 편집기의 강력함과 디자인 툴의 직관성을 하나로 통합했습니다. 이제 이미지 캡처 대신 텍스트와 레이아웃이 온전히 살아있는 동적인 웹 프레젠테이션을 손쉽게 제작하세요.
        </p>
      </div>

      <!-- Left Column Visual Accent (Sleek cards showing efficiency with SVG charts) -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 100px; top: 660px; width: 750px; height: 180px; background: rgba(248, 250, 252, 0.85); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 20px 25px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.03); z-index: 2;">
        <!-- Left Sub-card: Time saved -->
        <div style="display: flex; align-items: center; gap: 15px; flex: 1.1;">
          <!-- SVG Donut Chart representing time reduction -->
          <svg width="80" height="80" viewBox="0 0 36 36" style="flex-shrink: 0; filter: drop-shadow(0 4px 6px rgba(176, 138, 62, 0.15));">
            <path stroke="#E2DCD5" stroke-width="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path stroke="#B08A3E" stroke-width="3.5" stroke-dasharray="67 100" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="21.2" font-family="'Noto Sans KR', sans-serif" font-weight="900" font-size="8px" fill="#0B1F3A" text-anchor="middle">-66%</text>
          </svg>
          <div>
            <div style="font-size: 14px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">평균 제작 시간</div>
            <div style="font-size: 30px; font-weight: 900; color: #0B1F3A; margin-top: 2px; white-space: nowrap;">3시간 → <span style="color: #B08A3E;">1시간</span></div>
          </div>
        </div>

        <!-- Divider rule -->
        <div style="width: 2px; height: 90px; background: rgba(226, 232, 240, 0.8); margin: 0 5px;"></div>

        <!-- Right Sub-card: Productivity increase -->
        <div style="display: flex; align-items: center; gap: 15px; flex: 1.1; justify-content: flex-end;">
          <!-- SVG Donut Chart representing productivity gain -->
          <svg width="80" height="80" viewBox="0 0 36 36" style="flex-shrink: 0; filter: drop-shadow(0 4px 6px rgba(58, 102, 184, 0.15));">
            <path stroke="#E2E8F0" stroke-width="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path stroke="#3A66B8" stroke-width="3.5" stroke-dasharray="100 100" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="21.2" font-family="'Noto Sans KR', sans-serif" font-weight="900" font-size="8px" fill="#3A66B8" text-anchor="middle">3.0x</text>
          </svg>
          <div style="min-width: 150px;">
            <div style="font-size: 14px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">작업 생산성 향상</div>
            <div style="font-size: 30px; font-weight: 900; color: #3A66B8; margin-top: 2px; white-space: nowrap;">+ 200% <span style="font-size: 16px; color: #0B1F3A; font-weight: 700;">이상</span></div>
          </div>
        </div>
      </div>

      <!-- Right Column Header -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 950px; top: 180px; width: 870px; z-index: 2;">
        <span style="font-size: 18px; font-weight: 700; color: #B08A3E; letter-spacing: 2px;">KEY ADVANTAGES</span>
        <h2 style="font-size: 38px; font-weight: 800; color: #0B1F3A; margin-top: 5px;">3대 핵심 특장점</h2>
      </div>

      <!-- Card 1 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 260px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            1
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">실시간 시각적 편집 (WYSIWYG, 그 이상)</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">파워포인트처럼 요소를 드래그하여 직접 위치를 옮기고 더블 클릭하여 텍스트를 바로 수정할 수 있어, 코드를 몰라도 빠른 수정이 가능합니다.</p>
          </div>
        </div>
      </div>

      <!-- Card 2 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 510px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            2
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">강력한 AI 파일 변환 (PDF / PPTX / 이미지)</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">기존 정적 문서(PDF 등)를 가져오기만 하면, AI 엔진이 텍스트와 이미지 레이어를 완벽 분리하여 바로 편집 가능한 생동감 있는 HTML 문서로 복원해줍니다.</p>
          </div>
        </div>
      </div>

      <!-- Card 3 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 760px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            3
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">네이티브 파워포인트(PPTX) 내보내기</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">단순 캡처 이미지 출력이 아니라, 글꼴과 레이아웃이 네이티브로 살아있는 고성능 PPTX 파일로 즉시 다운로드하여 즉각적인 실무 발표에 활용할 수 있습니다.</p>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; bottom: 60px; font-size: 16px; color: #94A3B8; font-weight: 500; z-index: 2;">
        © 2026 BKSOFT. All rights reserved.
      </div>
      <div data-object="true" data-object-type="textbox" style="position: absolute; right: 100px; bottom: 60px; font-size: 16px; color: #94A3B8; font-weight: 700; z-index: 2;">
        01 / 01
      </div>
    </div>
</div>
</body></html>
`;

export const initialHtmlEn = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Live HTML Studio Presentation</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&amp;display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<style>
    /* Global Styles */
    html, body {
        overflow: hidden !important; /* Prevent internal scrollbars; scrolling is handled by the parent frame */
        margin: 0;
        padding: 0;
        background-color: #f1f5f9;
        font-family: 'Noto Sans KR', system-ui, sans-serif;
    }
    .slide-container {
        position: relative;
        width: 1920px;
        height: 1200px;
        background: linear-gradient(135deg, #F8FAFC 0%, #EEF2F6 50%, #E0E7FF 100%);
        box-shadow: 0 20px 50px rgba(11, 31, 58, 0.08);
        overflow: hidden;
        border-radius: 16px;
        margin: 40px auto;
    }
    /* Subtle background grid pattern for tech look */
    .slide-container::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image: 
            linear-gradient(to right, rgba(99, 102, 241, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
        background-size: 50px 50px;
        pointer-events: none;
        z-index: 1;
    }
    .slide-container * { margin: 0; padding: 0; box-sizing: border-box; }
</style>
</head>
<body>
    <!-- SLIDE 1: BKSOFT Live HTML Studio Key Features -->
    <div class="slide-container" style="position: relative; width: 1920px; height: 1200px; background: linear-gradient(135deg, #F8FAFC 0%, #EEF2F6 50%, #E0E7FF 100%); box-shadow: 0 20px 50px rgba(11, 31, 58, 0.08); overflow: hidden; border-radius: 16px; margin: 40px auto;">
      
      <!-- Ambient Blur Decorative Blobs (Background) -->
      <div style="position: absolute; right: -200px; top: -150px; width: 750px; height: 750px; border-radius: 50%; background: radial-gradient(circle, rgba(58, 102, 184, 0.15) 0%, rgba(255, 255, 255, 0) 70%); pointer-events: none; z-index: 1;"></div>
      <div style="position: absolute; left: -150px; bottom: -150px; width: 650px; height: 650px; border-radius: 50%; background: radial-gradient(circle, rgba(176, 138, 62, 0.1) 0%, rgba(255, 255, 255, 0) 70%); pointer-events: none; z-index: 1;"></div>
      
      <!-- Brand Header -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; top: 60px; font-size: 18px; font-weight: 700; color: #3A66B8; letter-spacing: 4px; z-index: 2;">
        LIVE HTML STUDIO
      </div>
      <div data-object="true" data-object-type="textbox" style="position: absolute; right: 100px; top: 60px; text-align: right; font-size: 16px; color: #64748B; letter-spacing: 1px; z-index: 2;">
        PRODUCT KEY FEATURES
      </div>

      <!-- Left Column -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; top: 180px; width: 750px; z-index: 2;">
        <span style="font-size: 18px; font-weight: 700; color: #B08A3E; letter-spacing: 2px;">01 . OVERVIEW</span>
        <h1 style="font-size: 64px; font-weight: 900; color: #0B1F3A; line-height: 1.25; margin-top: 15px; margin-bottom: 25px;">
          Web Design and Publishing<br>
          <span style="color: #3A66B8;">All in One, More Intuitive</span>
        </h1>
        <div style="width: 80px; height: 5px; background: #B08A3E; margin-bottom: 30px;"></div>
        <p style="font-size: 24px; color: #475569; line-height: 1.6; font-weight: 400;">
          Combined the power of a code editor and the intuitiveness of a design tool. Now easily create dynamic web presentations where text and layouts stay completely alive instead of static image captures.
        </p>
      </div>

      <!-- Left Column Visual Accent (Sleek cards showing efficiency with SVG charts) -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 100px; top: 660px; width: 750px; height: 180px; background: rgba(248, 250, 252, 0.85); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 20px 25px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.03); z-index: 2;">
        <!-- Left Sub-card: Time saved -->
        <div style="display: flex; align-items: center; gap: 15px; flex: 1.1;">
          <svg width="80" height="80" viewBox="0 0 36 36" style="flex-shrink: 0; filter: drop-shadow(0 4px 6px rgba(176, 138, 62, 0.15));">
            <path stroke="#E2DCD5" stroke-width="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path stroke="#B08A3E" stroke-width="3.5" stroke-dasharray="67 100" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="21.2" font-family="'Noto Sans KR', sans-serif" font-weight="900" font-size="8px" fill="#0B1F3A" text-anchor="middle">-66%</text>
          </svg>
          <div>
            <div style="font-size: 14px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Production Time</div>
            <div style="font-size: 30px; font-weight: 900; color: #0B1F3A; margin-top: 2px; white-space: nowrap;">3h → <span style="color: #B08A3E;">1h</span></div>
          </div>
        </div>

        <!-- Divider rule -->
        <div style="width: 2px; height: 90px; background: rgba(226, 232, 240, 0.8); margin: 0 5px;"></div>

        <!-- Right Sub-card: Productivity increase -->
        <div style="display: flex; align-items: center; gap: 15px; flex: 1.1; justify-content: flex-end;">
          <svg width="80" height="80" viewBox="0 0 36 36" style="flex-shrink: 0; filter: drop-shadow(0 4px 6px rgba(58, 102, 184, 0.15));">
            <path stroke="#E2E8F0" stroke-width="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path stroke="#3A66B8" stroke-width="3.5" stroke-dasharray="100 100" stroke-linecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <text x="18" y="21.2" font-family="'Noto Sans KR', sans-serif" font-weight="900" font-size="8px" fill="#3A66B8" text-anchor="middle">3.0x</text>
          </svg>
          <div style="min-width: 150px;">
            <div style="font-size: 14px; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Productivity Gain</div>
            <div style="font-size: 30px; font-weight: 900; color: #3A66B8; margin-top: 2px; white-space: nowrap;">+ 200% <span style="font-size: 16px; color: #0B1F3A; font-weight: 700;">Up</span></div>
          </div>
        </div>
      </div>

      <!-- Right Column Header -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 950px; top: 180px; width: 870px; z-index: 2;">
        <span style="font-size: 18px; font-weight: 700; color: #B08A3E; letter-spacing: 2px;">KEY ADVANTAGES</span>
        <h2 style="font-size: 38px; font-weight: 800; color: #0B1F3A; margin-top: 5px;">3 Key Features</h2>
      </div>

      <!-- Card 1 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 260px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            1
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">Real-time Visual Editing (WYSIWYG & Beyond)</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">Drag elements to position them, and double-click to edit text directly on the screen, enabling fast edits without any coding knowledge.</p>
          </div>
        </div>
      </div>

      <!-- Card 2 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 510px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            2
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">Powerful AI Document Import (PDF / PPTX / Image)</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">Simply import static documents (PDF, etc.), and the AI engine automatically separates text and image layers, converting them to editable HTML documents.</p>
          </div>
        </div>
      </div>

      <!-- Card 3 -->
      <div data-object="true" data-object-type="shape" style="position: absolute; left: 950px; top: 760px; width: 870px; height: 230px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); border: 1px solid rgba(226, 232, 240, 0.8); border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(11, 31, 58, 0.04); z-index: 2;">
        <div style="display: flex; gap: 25px; align-items: flex-start;">
          <div style="background: linear-gradient(135deg, #3A66B8 0%, #2563EB 100%); color: #FFFFFF; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; flex-shrink: 0; box-shadow: 0 4px 10px rgba(58, 102, 184, 0.2);">
            3
          </div>
          <div style="flex: 1;">
            <h3 style="font-size: 25px; font-weight: 900; color: #0B1F3A; margin: 0 0 12px 0; font-family: 'Noto Sans KR', sans-serif;">Native PowerPoint (PPTX) Export</h3>
            <p style="font-size: 20px; color: #475569; line-height: 1.65; margin: 0; font-family: 'Noto Sans KR', sans-serif;">Not just a simple image capture, download your design as a high-performance, native PPTX file with editable text and fonts for instant presentation use.</p>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div data-object="true" data-object-type="textbox" style="position: absolute; left: 100px; bottom: 60px; font-size: 16px; color: #94A3B8; font-weight: 500; z-index: 2;">
        © 2026 BKSOFT. All rights reserved.
      </div>
      <div data-object="true" data-object-type="textbox" style="position: absolute; right: 100px; bottom: 60px; font-size: 16px; color: #94A3B8; font-weight: 700; z-index: 2;">
        01 / 01
      </div>
    </div>
</div>
</body></html>
`;