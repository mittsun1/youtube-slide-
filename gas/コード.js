/**
* Google Slides Auto Generator Web API
* - POSTで slideData(JSON) を受け取り、スライドを生成してURLを返却
* - 固定デザイン/レイアウトは本ファイル内に保持
* - 認証: Script Properties の API_KEY が設定されていれば body.apiKey と照合
*/

// --- 1. 実行設定 ---
const SETTINGS = {
  SHOULD_CLEAR_ALL_SLIDES: true,
  TARGET_PRESENTATION_ID: null
};

// --- 2. デザイン設定 (Pixel Perfect Ver.) ---
const CONFIG = {
  BASE_PX: { W: 960, H: 540 },

  POS_PX: {
    titleSlide: {
      logo:  { left: 55,  top: 105,  width: 135 },
      title: { left: 50,  top: 200, width: 830, height: 90 },
      date:  { left: 50,  top: 450, width: 250, height: 40 }
    },

    contentSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      body:           { left: 25, top: 172, width: 910, height: 290 },
      twoColLeft:     { left: 25,  top: 172, width: 440, height: 290 },
      twoColRight:    { left: 495, top: 172, width: 440, height: 290 }
    },
    compareSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      leftBox:        { left: 25,  top: 152, width: 430, height: 290 },
      rightBox:       { left: 485, top: 152, width: 430, height: 290 }
    },
    processSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      area:           { left: 25, top: 152, width: 910, height: 290 }
    },
    timelineSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      area:           { left: 25, top: 172, width: 910, height: 290 }
    },
    diagramSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      lanesArea:      { left: 25, top: 172, width: 910, height: 290 }
    },
    cardsSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      gridArea:       { left: 25, top: 160, width: 910, height: 290 }
    },
    tableSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      area:           { left: 25, top: 160, width: 910, height: 290 }
    },
    progressSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      area:           { left: 25, top: 172, width: 910, height: 290 }
    },
    quoteSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      quoteMark:      { left: 40, top: 180, width: 100, height: 100 },
      quoteText:      { left: 150, top: 210, width: 700, height: 150 },
      author:         { right: 110, top: 370, width: 700, height: 30 }
    },
    kpiSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      gridArea:       { left: 25, top: 172, width: 910, height: 290 }
    },
    statsCompareSlide: {
      headerLogo:     { right: 20, top: 20, width: 75 },
      title:          { left: 25, top: 50,  width: 830, height: 65 },
      titleUnderline: { left: 25, top: 118, width: 260, height: 4 },
      subhead:        { left: 25, top: 130, width: 830, height: 40 },
      leftArea:       { left: 25, top: 172, width: 430, height: 290 },
      rightArea:      { left: 485, top: 172, width: 430, height: 290 }
    },
    sectionSlide: {
      title:    { left: 55, top: 230, width: 840, height: 80 },
      ghostNum: { left: 35, top: 120, width: 400, height: 200 }
    },
    footer: {
      leftText:  { left: 15, top: 505, width: 250, height: 20 },
      rightPage: { right: 15, top: 505, width: 50,  height: 20 }
    },
    bottomBar: { left: 0, top: 534, width: 960, height: 6 }
  },

  FONTS: {
    family: 'Arial',
    sizes: {
      title: 40, date: 16, sectionTitle: 38, contentTitle: 28, subhead: 18,
      body: 14, footer: 9, chip: 11, laneTitle: 13, small: 10,
      processStep: 14, axis: 12, ghostNum: 180
    }
  },
  COLORS: {
    primary_color: '#4285F4', text_primary: '#333333', background_white: '#FFFFFF',
    background_gray: '#f8f9fa', faint_gray: '#e8eaed', lane_title_bg: '#f8f9fa',
    table_header_bg: '#f8f9fa', lane_border: '#dadce0', card_bg: '#ffffff',
    card_border: '#dadce0', neutral_gray: '#9e9e9e', ghost_gray: '#efefed'
  },
  DIAGRAM: {
    laneGap_px: 24, lanePad_px: 10, laneTitle_h_px: 30, cardGap_px: 12,
    cardMin_h_px: 48, cardMax_h_px: 70, arrow_h_px: 10, arrowGap_px: 8
  },

  LOGOS: {
    header: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/640px-Google_2015_logo.svg.png',
    closing: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/640px-Google_2015_logo.svg.png'
  },

  FOOTER_TEXT: `© ${new Date().getFullYear()}`
};

// --- 3. グローバル入力データ（リクエストで上書き） ---
var slideData = [];

// --- 4. Web API: doPost ---
function doPost(e) {
  try {
    var body = {};
    if (e && e.postData && e.postData.contents) {
      var ct = String(e.postData.type || '').toLowerCase();
      if (ct.indexOf('application/json') !== -1) {
        body = JSON.parse(e.postData.contents);
      } else {
        // フォーム等: payload フィールド優先
        if (e.parameter && e.parameter.payload) body = JSON.parse(e.parameter.payload);
        else body = e.parameter || {};
      }
    }

    // APIキー認証（Script Properties に API_KEY がある場合のみ有効）
    var expectedKey = PropertiesService.getScriptProperties().getProperty('API_KEY');
    if (expectedKey) {
      var provided = String((body && body.apiKey) || (e && e.parameter && e.parameter.apiKey) || '');
      if (!provided || provided !== expectedKey) {
        return json({ status: 'error', message: 'invalid apiKey' }, 200);
      }
    }

    // 入力取得
    var overrides = (body && body.settings) || {};
    var options   = (body && body.options)  || {};
    var input     = (body && body.slideData) || [];
    if (!Array.isArray(input) || input.length === 0) {
      return json({ status: 'error', message: 'slideData is empty' }, 200);
    }

    // グローバルにセット（内部のbuildAgendaなどが参照）
    slideData = input;

    // 生成実行
    var result = generatePresentation(overrides, options);
    return json({ status: 'ok', presentationId: result.id, url: result.url, slides: result.slides }, 200);

  } catch (err) {
    return json({ status: 'error', message: err.message, stack: String(err.stack || '') }, 200);
  }
}

function json(obj, _status) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// --- 5. メイン生成 ---
let __SECTION_COUNTER = 0;

function generatePresentation(overrides, options) {
  // 設定上書き
  if (overrides && typeof overrides.primaryColor === 'string') CONFIG.COLORS.primary_color = overrides.primaryColor;
  if (overrides && typeof overrides.footerText === 'string')  CONFIG.FOOTER_TEXT = overrides.footerText;
  if (overrides && typeof overrides.headerLogoUrl === 'string')  CONFIG.LOGOS.header = overrides.headerLogoUrl;
  if (overrides && typeof overrides.closingLogoUrl === 'string') CONFIG.LOGOS.closing = overrides.closingLogoUrl;
  if (overrides && typeof overrides.fontFamily === 'string')     CONFIG.FONTS.family = overrides.fontFamily;

  // 実行設定
  var clearAll = (options && typeof options.clearAllSlides === 'boolean') ? options.clearAllSlides : true;
  var targetId = (options && options.targetPresentationId) ? String(options.targetPresentationId) : null;
  var presTitle = (options && options.presentationTitle) ? String(options.presentationTitle) : 'Generated Deck';

  var presentation;
  if (targetId) {
    presentation = SlidesApp.openById(targetId);
  } else {
    presentation = SlidesApp.create(presTitle);
  }
  if (!presentation) throw new Error('プレゼンテーションを取得できません。');

  // 新規でも最初の空スライドを消して整える
  if (clearAll) {
    var slides = presentation.getSlides();
    for (var i = slides.length - 1; i >= 0; i--) slides[i].remove();
  }

  __SECTION_COUNTER = 0;
  var layout = createLayoutManager(presentation.getPageWidth(), presentation.getPageHeight());

  var pageCounter = 0;
  var lastSlideId = null;
  for (var idx = 0; idx < slideData.length; idx++) {
    var data = slideData[idx] || {};
    try {
      var generator = slideGenerators[data.type];
      if (data.type !== 'title' && data.type !== 'closing') pageCounter++;
      if (typeof generator === 'function') {
        var slide = presentation.appendSlide(SlidesApp.PredefinedLayout.BLANK);
        generator(slide, data, layout, pageCounter);
        lastSlideId = slide.getObjectId();

        // スピーカーノート
        if (data.notes) {
          try {
            var notesShape = slide.getNotesPage().getSpeakerNotesShape();
            if (notesShape) notesShape.getText().setText(String(data.notes));
          } catch (e) {
            Logger.log('スピーカーノート設定失敗: ' + e.message);
          }
        }
      }
    } catch (e) {
      Logger.log('生成スキップ: ' + (data.type || 'N/A') + ' | ' + (data.title || 'N/A') + ' | ' + e.message);
    }
  }

  var id = presentation.getId();
  var baseUrl = 'https://docs.google.com/presentation/d/' + id + '/edit';
  var url = lastSlideId ? baseUrl + '?slide=id.' + lastSlideId + '#slide=id.' + lastSlideId : baseUrl;
  return { id: id, url: url, slides: pageCounter };
}

// --- 6. ディスパッチャ ---
const slideGenerators = {
  title: createTitleSlide,
  section: createSectionSlide,
  content: createContentSlide,
  compare: createCompareSlide,
  process: createProcessSlide,
  timeline: createTimelineSlide,
  diagram: createDiagramSlide,
  cards: createCardsSlide,
  headerCards: createHeaderCardsSlide,
  table: createTableSlide,
  progress: createProgressSlide,
  quote: createQuoteSlide,
  kpi: createKpiSlide,
  closing: createClosingSlide,
  bulletCards: createBulletCardsSlide,
  faq: createFaqSlide,
  statsCompare: createStatsCompareSlide
};

// --- 7. 生成関数群（必要分のみ） ---
function createTitleSlide(slide, data, layout) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);

  var logoRect = layout.getRect('titleSlide.logo');
  try {
    var logo = slide.insertImage(CONFIG.LOGOS.header);
    var aspect = logo.getHeight() / logo.getWidth();
    logo.setLeft(logoRect.left).setTop(logoRect.top).setWidth(logoRect.width).setHeight(logoRect.width * aspect);
  } catch (e) {}

  var titleRect = layout.getRect('titleSlide.title');
  var titleShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, titleRect.left, titleRect.top, titleRect.width, titleRect.height);
  setStyledText(titleShape, String(data.title || ''), { size: CONFIG.FONTS.sizes.title, bold: true });

  var dateRect = layout.getRect('titleSlide.date');
  var dateShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, dateRect.left, dateRect.top, dateRect.width, dateRect.height);
  dateShape.getText().setText(String(data.date || ''));
  applyTextStyle(dateShape.getText(), { size: CONFIG.FONTS.sizes.date });

  drawBottomBar(slide, layout);
}

function createSectionSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_gray);

  __SECTION_COUNTER++;
  var parsedNum = (function() {
    if (Number.isFinite(data.sectionNo)) return Number(data.sectionNo);
    var m = String(data.title || '').match(/^\s*(\d+)[\.．]/);
    return m ? Number(m[1]) : __SECTION_COUNTER;
  })();
  var num = String(parsedNum).padStart(2, '0');

  var ghostRect = layout.getRect('sectionSlide.ghostNum');
  var ghost = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, ghostRect.left, ghostRect.top, ghostRect.width, ghostRect.height);
  ghost.getText().setText(num);
  applyTextStyle(ghost.getText(), { size: CONFIG.FONTS.sizes.ghostNum, color: CONFIG.COLORS.ghost_gray, bold: true });
  try { ghost.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e) {}

  var titleRect = layout.getRect('sectionSlide.title');
  var titleShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, titleRect.left, titleRect.top, titleRect.width, titleRect.height);
  titleShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
  setStyledText(titleShape, String(data.title || ''), { size: CONFIG.FONTS.sizes.sectionTitle, bold: true, align: SlidesApp.ParagraphAlignment.CENTER });

  addCucFooter(slide, layout, pageNum);
}

function createContentSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'contentSlide', String(data.title || ''));
  var dy = 0;

  // アジェンダ安全装置
  var isAgenda = isAgendaTitle(String(data.title || ''));
  var points = Array.isArray(data.points) ? data.points.slice(0) : [];
  if (isAgenda && (!points || points.length === 0)) {
    points = buildAgendaFromSlideData();
    if (points.length === 0) points = ['本日の目的', '進め方', '次のアクション'];
  }

  var hasImages = Array.isArray(data.images) && data.images.length > 0;
  var isTwo = !!(data.twoColumn || data.columns);

  if ((isTwo && (data.columns || points)) || (!isTwo && points && points.length > 0)) {
    if (isTwo) {
      var L = [], R = [];
      if (Array.isArray(data.columns) && data.columns.length === 2) {
        L = data.columns[0] || []; R = data.columns[1] || [];
      } else {
        var mid = Math.ceil(points.length / 2);
        L = points.slice(0, mid); R = points.slice(mid);
      }
      var leftRect = offsetRect(layout.getRect('contentSlide.twoColLeft'), 0, dy);
      var rightRect = offsetRect(layout.getRect('contentSlide.twoColRight'), 0, dy);
      var leftShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, leftRect.left, leftRect.top, leftRect.width, leftRect.height);
      var rightShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, rightRect.left, rightRect.top, rightRect.width, rightRect.height);
      setBulletsWithInlineStyles(leftShape, L);
      setBulletsWithInlineStyles(rightShape, R);
    } else {
      var bodyRect = offsetRect(layout.getRect('contentSlide.body'), 0, dy);
      if (isAgenda) {
        drawNumberedItems(slide, layout, bodyRect, points);
      } else {
        var bodyShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, bodyRect.left, bodyRect.top, bodyRect.width, bodyRect.height);
        setBulletsWithInlineStyles(bodyShape, points);
      }
    }
  }

  if (hasImages) {
    var area = offsetRect(layout.getRect('contentSlide.body'), 0, dy);
    renderImagesInArea(slide, layout, area, normalizeImages(data.images));
  }

  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createCompareSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'compareSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'compareSlide', data.subhead);

  var leftBox = offsetRect(layout.getRect('compareSlide.leftBox'), 0, dy);
  var rightBox = offsetRect(layout.getRect('compareSlide.rightBox'), 0, dy);
  drawCompareBox(slide, leftBox, data.leftTitle || '選択肢A', data.leftItems || []);
  drawCompareBox(slide, rightBox, data.rightTitle || '選択肢B', data.rightItems || []);

  drawBottomBarAndFooter(slide, layout, pageNum);
}
function drawCompareBox(slide, rect, title, items) {
  var box = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, rect.left, rect.top, rect.width, rect.height);
  box.getFill().setSolidFill(CONFIG.COLORS.lane_title_bg);
  box.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.lane_border);
  box.getBorder().setWeight(1);

  var th = 0.75 * 40;
  var titleBar = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, rect.left, rect.top, rect.width, th);
  titleBar.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  titleBar.getBorder().setTransparent();
  setStyledText(titleBar, String(title || ''), { size: CONFIG.FONTS.sizes.laneTitle, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });

  var pad = 0.75 * 12;
  var textRect = { left: rect.left + pad, top: rect.top + th + pad, width: rect.width - pad * 2, height: rect.height - th - pad * 2 };
  var body = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, textRect.left, textRect.top, textRect.width, textRect.height);
  setBulletsWithInlineStyles(body, items);
}

function createProcessSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'processSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'processSlide', data.subhead);

  var area = offsetRect(layout.getRect('processSlide.area'), 0, dy);
  var steps = Array.isArray(data.steps) ? data.steps : [];
  var n = Math.max(1, steps.length);

  var topPadding = layout.pxToPt(30);
  var bottomPadding = layout.pxToPt(10);
  var drawableHeight = area.height - topPadding - bottomPadding;
  var gapY = drawableHeight / Math.max(1, n - 1);
  var cx = area.left + layout.pxToPt(44);
  var top0 = area.top + topPadding;

  var line = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, cx - layout.pxToPt(1), top0 + layout.pxToPt(6), layout.pxToPt(2), gapY * (n - 1));
  line.getFill().setSolidFill(CONFIG.COLORS.faint_gray);
  line.getBorder().setTransparent();

  for (var i = 0; i < n; i++) {
    var cy = top0 + gapY * i;
    var sz = layout.pxToPt(28);
    var numBox = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, cx - sz/2, cy - sz/2, sz, sz);
    numBox.getFill().setSolidFill(CONFIG.COLORS.primary_color);
    numBox.getBorder().setTransparent();
    var num = numBox.getText(); num.setText(String(i + 1));
    applyTextStyle(num, { size: 12, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });

    var cleanText = String(steps[i] || '').replace(/^\s*\d+[\.\s]*/, '');
    var txt = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, cx + layout.pxToPt(28), cy - layout.pxToPt(16), area.width - layout.pxToPt(70), layout.pxToPt(32));
    setStyledText(txt, cleanText, { size: CONFIG.FONTS.sizes.processStep });
    try { txt.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
  }

  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createTimelineSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'timelineSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'timelineSlide', data.subhead);

  var area = offsetRect(layout.getRect('timelineSlide.area'), 0, dy);
  var milestones = Array.isArray(data.milestones) ? data.milestones : [];
  if (milestones.length === 0) { drawBottomBarAndFooter(slide, layout, pageNum); return; }

  var inner = layout.pxToPt(80);
  var baseY = area.top + area.height * 0.50;
  var leftX = area.left + inner;
  var rightX = area.left + area.width - inner;

  var line = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, leftX, baseY - layout.pxToPt(1), rightX - leftX, layout.pxToPt(2));
  line.getFill().setSolidFill(CONFIG.COLORS.neutral_gray);
  line.getBorder().setTransparent();

  var dotR = layout.pxToPt(8);
  var gap = (rightX - leftX) / Math.max(1, (milestones.length - 1));

  milestones.forEach(function(m, i) {
    var x = leftX + gap * i - dotR / 2;
    var dot = slide.insertShape(SlidesApp.ShapeType.ELLIPSE, x, baseY - dotR / 2, dotR, dotR);
    var progress = milestones.length > 1 ? i / (milestones.length - 1) : 0;
    var brightness = 1.5 - (progress * 0.8);
    dot.getFill().setSolidFill(adjustColorBrightness(CONFIG.COLORS.primary_color, brightness));
    dot.getBorder().setTransparent();

    var labelShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, x - layout.pxToPt(50) + dotR/2, baseY - layout.pxToPt(70), layout.pxToPt(100), layout.pxToPt(18));
    labelShape.getFill().setTransparent();
    labelShape.getBorder().setTransparent();
    setStyledText(labelShape, String(m.label || ''), { size: CONFIG.FONTS.sizes.small, bold: true, align: SlidesApp.ParagraphAlignment.CENTER });

    var dateShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, x - layout.pxToPt(50) + dotR/2, baseY + layout.pxToPt(15), layout.pxToPt(100), layout.pxToPt(18));
    dateShape.getFill().setTransparent();
    dateShape.getBorder().setTransparent();
    setStyledText(dateShape, String(m.date || ''), { size: CONFIG.FONTS.sizes.small, color: CONFIG.COLORS.neutral_gray, align: SlidesApp.ParagraphAlignment.CENTER });
  });

  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createDiagramSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'diagramSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'diagramSlide', data.subhead);

  var lanes = Array.isArray(data.lanes) ? data.lanes : [];
  var area0 = layout.getRect('diagramSlide.lanesArea');
  var area = offsetRect(area0, 0, dy);

  var px = function(p){ return layout.pxToPt(p); };
  var laneGap = px(CONFIG.DIAGRAM.laneGap_px);
  var lanePad = px(CONFIG.DIAGRAM.lanePad_px);
  var laneTitleH = px(CONFIG.DIAGRAM.laneTitle_h_px);
  var cardGap = px(CONFIG.DIAGRAM.cardGap_px);
  var cardMinH = px(CONFIG.DIAGRAM.cardMin_h_px);
  var cardMaxH = px(CONFIG.DIAGRAM.cardMax_h_px);
  var arrowH = px(CONFIG.DIAGRAM.arrow_h_px);
  var arrowGap = px(CONFIG.DIAGRAM.arrowGap_px);

  var n = Math.max(1, lanes.length);
  var laneW = (area.width - laneGap * (n - 1)) / n;

  var cardBoxes = [];
  for (var j = 0; j < n; j++) {
    var lane = lanes[j] || { title: '', items: [] };
    var left = area.left + j * (laneW + laneGap);
    var top = area.top;

    var lt = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, left, top, laneW, laneTitleH);
    lt.getFill().setSolidFill(CONFIG.COLORS.lane_title_bg);
    lt.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.lane_border);
    lt.getBorder().setWeight(1);
    lt.getText().setText(String(lane.title || ''));
    applyTextStyle(lt.getText(), { size: CONFIG.FONTS.sizes.laneTitle, bold: true, align: SlidesApp.ParagraphAlignment.CENTER });

    var items = Array.isArray(lane.items) ? lane.items : [];
    var availH = area.height - laneTitleH - lanePad * 2;
    var rows = Math.max(1, items.length);
    var idealH = (availH - cardGap * (rows - 1)) / rows;
    var cardH = Math.max(cardMinH, Math.min(cardMaxH, idealH));
    var totalH = cardH * rows + cardGap * (rows - 1);
    var firstTop = top + laneTitleH + lanePad + Math.max(0, (availH - totalH) / 2);

    cardBoxes[j] = [];
    for (var i = 0; i < rows; i++) {
      var cardTop = firstTop + i * (cardH + cardGap);
      var cardLeft = left + lanePad;
      var cardWidth = laneW - lanePad * 2;

      var card = slide.insertShape(SlidesApp.ShapeType.ROUND_RECTANGLE, cardLeft, cardTop, cardWidth, cardH);
      card.getFill().setSolidFill(CONFIG.COLORS.card_bg);
      card.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
      card.getBorder().setWeight(1);
      setStyledText(card, String(items[i] || ''), { size: CONFIG.FONTS.sizes.body });
      try { card.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
      cardBoxes[j][i] = { left: cardLeft, top: cardTop, width: cardWidth, height: cardH };
    }
  }

  var maxRows = Math.max.apply(null, cardBoxes.map(function(a){ return a.length; }));
  for (var jj = 0; jj < n - 1; jj++) {
    var L = cardBoxes[jj], R = cardBoxes[jj + 1];
    for (var ii = 0; ii < maxRows; ii++) {
      var a = L[ii], b = R[ii];
      if (a && b) drawArrowBetweenRects(slide, a, b, arrowH, arrowGap);
    }
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}
function drawArrowBetweenRects(slide, a, b, arrowH, arrowGap) {
  var fromX = a.left + a.width;
  var toX   = b.left;
  var width = Math.max(0, toX - fromX - arrowGap * 2);
  if (width < 8) return;
  var yMid = a.top + a.height/2;
  var top = yMid - arrowH / 2;
  var left = fromX + arrowGap;
  var arr = slide.insertShape(SlidesApp.ShapeType.RIGHT_ARROW, left, top, width, arrowH);
  arr.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  arr.getBorder().setTransparent();
}

function createCardsSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'cardsSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'cardsSlide', data.subhead);

  var area = offsetRect(layout.getRect('cardsSlide.gridArea'), 0, dy);
  var items = Array.isArray(data.items) ? data.items : [];
  var cols = Math.min(3, Math.max(2, Number(data.columns) || (items.length <= 4 ? 2 : 3)));
  var gap = layout.pxToPt(16);
  var rows = Math.ceil(items.length / cols);
  var cardW = (area.width - gap * (cols - 1)) / cols;
  var cardH = Math.max(layout.pxToPt(92), (area.height - gap * (rows - 1)) / rows);

  for (var idx = 0; idx < items.length; idx++) {
    var r = Math.floor(idx / cols), c = idx % cols;
    var left = area.left + c * (cardW + gap);
    var top  = area.top  + r * (cardH + gap);

    var card = slide.insertShape(SlidesApp.ShapeType.ROUND_RECTANGLE, left, top, cardW, cardH);
    card.getFill().setSolidFill(CONFIG.COLORS.card_bg);
    card.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
    card.getBorder().setWeight(1);

    var obj = items[idx];
    if (typeof obj === 'string') {
      setStyledText(card, obj, { size: CONFIG.FONTS.sizes.body });
    } else {
      var title = String(obj.title || '');
      var desc  = String(obj.desc || '');
      if (title && desc) {
        var combined = title + '\n\n' + desc;
        setStyledText(card, combined, { size: CONFIG.FONTS.sizes.body });
        try { card.getText().getRange(0, title.length).getTextStyle().setBold(true); } catch(e){}
      } else if (title) {
        setStyledText(card, title, { size: CONFIG.FONTS.sizes.body, bold: true });
      } else {
        setStyledText(card, desc, { size: CONFIG.FONTS.sizes.body });
      }
    }
    try { card.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e) {}
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createHeaderCardsSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'cardsSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'cardsSlide', data.subhead);

  var area = offsetRect(layout.getRect('cardsSlide.gridArea'), 0, dy);
  var items = Array.isArray(data.items) ? data.items : [];
  var cols = Math.min(3, Math.max(2, Number(data.columns) || (items.length <= 4 ? 2 : 3)));
  var gap = layout.pxToPt(16);
  var rows = Math.ceil(items.length / cols);
  var cardW = (area.width - gap * (cols - 1)) / cols;
  var cardH = Math.max(layout.pxToPt(92), (area.height - gap * (rows - 1)) / rows);

  for (var idx = 0; idx < items.length; idx++) {
    var r = Math.floor(idx / cols), c = idx % cols;
    var left = area.left + c * (cardW + gap);
    var top  = area.top  + r * (cardH + gap);

    var obj = items[idx];
    var titleText = (typeof obj === 'string') ? '' : String(obj.title || '');
    var descText  = (typeof obj === 'string') ? String(obj) : String(obj.desc || '');

    var headerHeight = layout.pxToPt(40);
    var headerShape = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, left, top, cardW, headerHeight);
    headerShape.getFill().setSolidFill(CONFIG.COLORS.primary_color);
    headerShape.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
    headerShape.getBorder().setWeight(1);

    var bodyShape = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, left, top + headerHeight, cardW, cardH - headerHeight);
    bodyShape.getFill().setSolidFill(CONFIG.COLORS.card_bg);
    bodyShape.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
    bodyShape.getBorder().setWeight(1);

    var headerTextShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left, top, cardW, headerHeight);
    setStyledText(headerTextShape, titleText, { size: CONFIG.FONTS.sizes.body, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });
    try { headerTextShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}

    var bodyTextShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left, top + headerHeight, cardW, cardH - headerHeight);
    setStyledText(bodyTextShape, descText, { size: CONFIG.FONTS.sizes.body, align: SlidesApp.ParagraphAlignment.CENTER });
    try { bodyTextShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createTableSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'tableSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'tableSlide', data.subhead);

  var area = offsetRect(layout.getRect('tableSlide.area'), 0, dy);
  var headers = Array.isArray(data.headers) ? data.headers : [];
  var rows = Array.isArray(data.rows) ? data.rows : [];

  try {
    if (headers.length > 0) {
      var table = slide.insertTable(rows.length + 1, headers.length);
      table.setLeft(area.left).setTop(area.top).setWidth(area.width);
      for (var c = 0; c < headers.length; c++) {
        var cell = table.getCell(0, c);
        cell.getFill().setSolidFill(CONFIG.COLORS.table_header_bg);
        setStyledText(cell, String(headers[c] || ''), { bold: true, align: SlidesApp.ParagraphAlignment.CENTER });
      }
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r] || [];
        for (var cc = 0; cc < headers.length; cc++) {
          var cell2 = table.getCell(r + 1, cc);
          setStyledText(cell2, String(row[cc] || ''), { align: SlidesApp.ParagraphAlignment.CENTER });
        }
      }
    } else {
      throw new Error('headers is empty');
    }
  } catch (e) {
    var cols = Math.max(1, headers.length || 3);
    var rcount = rows.length + 1;
    var gap = layout.pxToPt(1);
    var cellW = (area.width - gap * (cols - 1)) / cols;
    var cellH = (area.height - gap * (rcount - 1)) / rcount;

    var drawCell = function(rr, cc, text, isHeader) {
      var left = area.left + cc * (cellW + gap);
      var top  = area.top  + rr * (cellH + gap);
      var cell = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, left, top, cellW, cellH);
      cell.getFill().setSolidFill(isHeader ? CONFIG.COLORS.table_header_bg : CONFIG.COLORS.background_white);
      cell.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
      cell.getBorder().setWeight(1);
      setStyledText(cell, String(text || ''), { bold: !!isHeader, align: SlidesApp.ParagraphAlignment.CENTER });
      try { cell.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
    };
    (headers.length ? headers : ['項目','値1','値2']).forEach(function(h, c){ drawCell(0, c, h, true); });
    for (var r2 = 0; r2 < rows.length; r2++) {
      var row2 = rows[r2] || [];
      for (var c2 = 0; c2 < (headers.length || 3); c2++) drawCell(r2 + 1, c2, row2[c2], false);
    }
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createProgressSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'progressSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'progressSlide', data.subhead);

  var area = offsetRect(layout.getRect('progressSlide.area'), 0, dy);
  var items = Array.isArray(data.items) ? data.items : [];
  var n = Math.max(1, items.length);
  var rowH = area.height / n;

  for (var i = 0; i < n; i++) {
    var rowCenterY = area.top + i * rowH + rowH / 2;
    var textHeight = layout.pxToPt(18);
    var barHeight = layout.pxToPt(14);

    var textY = rowCenterY - textHeight / 2;
    var barY = rowCenterY - barHeight / 2;

    var label = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left, textY, layout.pxToPt(150), textHeight);
    setStyledText(label, String(items[i].label || ''), { size: CONFIG.FONTS.sizes.body });
    try { label.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}

    var barLeft = area.left + layout.pxToPt(160);
    var barW    = area.width - layout.pxToPt(300);
    var barBG = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, barLeft, barY, barW, barHeight);
    barBG.getFill().setSolidFill(CONFIG.COLORS.faint_gray); barBG.getBorder().setTransparent();

    var p = Math.max(0, Math.min(100, Number(items[i].percent || 0)));
    if (p > 0) {
      var barFG = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, barLeft, barY, barW * (p/100), barHeight);
      barFG.getFill().setSolidFill(CONFIG.COLORS.primary_color); barFG.getBorder().setTransparent();
    }

    var pct = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, barLeft + barW + layout.pxToPt(10), textY, layout.pxToPt(80), textHeight);
    pct.getText().setText(String(p) + '%');
    applyTextStyle(pct.getText(), { size: CONFIG.FONTS.sizes.small, color: CONFIG.COLORS.neutral_gray });
    try { pct.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createQuoteSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'quoteSlide', String(data.title || '引用'));
  var dy = drawSubheadIfAny(slide, layout, 'quoteSlide', data.subhead);

  var markRect = offsetRect(layout.getRect('quoteSlide.quoteMark'), 0, dy);
  var markShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, markRect.left, markRect.top, markRect.width, markRect.height);
  markShape.getText().setText('“');
  applyTextStyle(markShape.getText(), { size: 120, color: CONFIG.COLORS.ghost_gray, bold: true });

  var textRect = offsetRect(layout.getRect('quoteSlide.quoteText'), 0, dy);
  var textShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, textRect.left, textRect.top, textRect.width, textRect.height);
  setStyledText(textShape, String(data.text || ''), { size: 24, align: SlidesApp.ParagraphAlignment.START });
  try { textShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}

  var authorRect = offsetRect(layout.getRect('quoteSlide.author'), 0, dy);
  var authorShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, authorRect.left, authorRect.top, authorRect.width, authorRect.height);
  setStyledText(authorShape, '— ' + String(data.author || ''), { size: 16, color: CONFIG.COLORS.neutral_gray, align: SlidesApp.ParagraphAlignment.END });

  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createKpiSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'kpiSlide', String(data.title || '主要指標'));
  var dy = drawSubheadIfAny(slide, layout, 'kpiSlide', data.subhead);

  var area = offsetRect(layout.getRect('kpiSlide.gridArea'), 0, dy);
  var items = Array.isArray(data.items) ? data.items : [];
  var cols = Math.min(4, Math.max(2, Number(data.columns) || (items.length <= 4 ? items.length : 4)));
  var gap = layout.pxToPt(16);
  var cardW = (area.width - gap * (cols - 1)) / cols;
  var cardH = layout.pxToPt(240);

  for (var idx = 0; idx < items.length; idx++) {
    var c = idx % cols;
    var r = Math.floor(idx / cols);
    var left = area.left + c * (cardW + gap);
    var top  = area.top  + r * (cardH + gap);

    var card = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, left, top, cardW, cardH);
    card.getFill().setSolidFill(CONFIG.COLORS.card_bg);
    card.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
    card.getBorder().setWeight(1);

    var item = items[idx] || {};
    var pad = layout.pxToPt(15);
    var contentWidth = cardW - (pad * 2);

    var labelShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left + pad, top + layout.pxToPt(25), contentWidth, layout.pxToPt(35));
    setStyledText(labelShape, String(item.label || 'KPI'), { size: 14, color: CONFIG.COLORS.neutral_gray });

    var valueShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left + pad, top + layout.pxToPt(80), contentWidth, layout.pxToPt(80));
    setStyledText(valueShape, String(item.value || '0'), { size: 32, bold: true, align: SlidesApp.ParagraphAlignment.CENTER });
    try { valueShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}

    var changeShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, left + pad, top + layout.pxToPt(180), contentWidth, layout.pxToPt(40));
    var changeColor = CONFIG.COLORS.text_primary;
    if (item.status === 'bad') changeColor = adjustColorBrightness(CONFIG.COLORS.primary_color, 0.7);
    if (item.status === 'good') changeColor = adjustColorBrightness(CONFIG.COLORS.primary_color, 1.3);
    setStyledText(changeShape, String(item.change || ''), { size: 14, color: changeColor, bold: true, align: SlidesApp.ParagraphAlignment.END });
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createClosingSlide(slide, data, layout) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  try {
    var image = slide.insertImage(CONFIG.LOGOS.closing);
    var imgW_pt = layout.pxToPt(450) * layout.scaleX;
    var aspect = image.getHeight() / image.getWidth();
    image.setWidth(imgW_pt).setHeight(imgW_pt * aspect);
    image.setLeft((layout.pageW_pt - imgW_pt) / 2).setTop((layout.pageH_pt - (imgW_pt * aspect)) / 2);
  } catch (e) {}
}

function createBulletCardsSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'contentSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'contentSlide', data.subhead);

  var area = offsetRect(layout.getRect('contentSlide.body'), 0, dy);
  var items = Array.isArray(data.items) ? data.items : [];
  var totalItems = Math.min(items.length, 3);
  if (totalItems === 0) { drawBottomBarAndFooter(slide, layout, pageNum); return; }

  var gap = layout.pxToPt(16);
  var minCardHeight = layout.pxToPt(90);
  var maxCardHeight = layout.pxToPt(120);
  var idealCardHeight = (area.height - (totalItems - 1) * gap) / totalItems;
  var cardHeight = Math.max(minCardHeight, Math.min(maxCardHeight, idealCardHeight));

  var currentY = area.top;
  for (var i = 0; i < totalItems; i++) {
    var item = items[i] || {};
    var card = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, area.left, currentY, area.width, cardHeight);
    card.getFill().setSolidFill(CONFIG.COLORS.background_gray);
    card.getBorder().getLineFill().setSolidFill(CONFIG.COLORS.card_border);
    card.getBorder().setWeight(1);

    var padding = layout.pxToPt(20);
    var title = String(item.title || '');
    var desc  = String(item.desc || '');

    if (title && desc) {
      var titleShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left + padding, currentY + layout.pxToPt(12), area.width - padding * 2, layout.pxToPt(18));
      titleShape.getFill().setTransparent(); titleShape.getBorder().setTransparent();
      setStyledText(titleShape, title, { size: 14, bold: true });

      var descShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left + padding, currentY + layout.pxToPt(38), area.width - padding * 2, cardHeight - layout.pxToPt(48));
      descShape.getFill().setTransparent(); descShape.getBorder().setTransparent();
      setStyledText(descShape, desc, { size: 14, color: CONFIG.COLORS.text_primary });
    } else if (title) {
      var tShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left + padding, currentY, area.width - padding * 2, cardHeight);
      tShape.getFill().setTransparent(); tShape.getBorder().setTransparent();
      tShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
      setStyledText(tShape, title, { size: 14, bold: true });
    } else {
      var dShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left + padding, currentY, area.width - padding * 2, cardHeight);
      dShape.getFill().setTransparent(); dShape.getBorder().setTransparent();
      dShape.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE);
      setStyledText(dShape, desc, { size: 14, color: CONFIG.COLORS.text_primary });
    }
    currentY += cardHeight + gap;
  }
  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createFaqSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'contentSlide', String(data.title || 'よくあるご質問'));
  var dy = 0;

  var area = offsetRect(layout.getRect('contentSlide.body'), 0, dy);
  var items = Array.isArray(data.items) ? data.items.slice(0, 4) : [];
  if (items.length === 0) { drawBottomBarAndFooter(slide, layout, pageNum); return; }

  var currentY = area.top;
  items.forEach(function(item) {
    var qShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left, currentY, area.width, layout.pxToPt(40));
    var qText = qShape.getText();
    var fullQText = 'Q. ' + String(item.q || '');
    qText.setText(fullQText);
    applyTextStyle(qText.getRange(0, 2), { size: 16, bold: true, color: CONFIG.COLORS.primary_color });
    if (fullQText.length > 2) applyTextStyle(qText.getRange(2, fullQText.length), { size: 14, bold: true });
    var qBounds = qShape.getHeight();
    currentY += qBounds + layout.pxToPt(4);

    var aShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, area.left + layout.pxToPt(20), currentY, area.width - layout.pxToPt(20), layout.pxToPt(60));
    setStyledText(aShape, 'A. ' + String(item.a || ''), { size: 14 });
    var aBounds = aShape.getHeight();
    currentY += aBounds + layout.pxToPt(15);
  });

  drawBottomBarAndFooter(slide, layout, pageNum);
}

function createStatsCompareSlide(slide, data, layout, pageNum) {
  slide.getBackground().setSolidFill(CONFIG.COLORS.background_white);
  drawStandardTitleHeader(slide, layout, 'statsCompareSlide', String(data.title || ''));
  var dy = drawSubheadIfAny(slide, layout, 'statsCompareSlide', data.subhead);

  var leftArea = offsetRect(layout.getRect('statsCompareSlide.leftArea'), 0, dy);
  var rightArea = offsetRect(layout.getRect('statsCompareSlide.rightArea'), 0, dy);

  var headerHeight = layout.pxToPt(40);
  var leftHeader = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, leftArea.left, leftArea.top, leftArea.width, headerHeight);
  leftHeader.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  leftHeader.getBorder().setTransparent();
  setStyledText(leftHeader, String(data.leftTitle || '現在'), { size: CONFIG.FONTS.sizes.laneTitle, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });

  var rightHeader = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, rightArea.left, rightArea.top, rightArea.width, headerHeight);
  rightHeader.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  rightHeader.getBorder().setTransparent();
  setStyledText(rightHeader, String(data.rightTitle || '目標'), { size: CONFIG.FONTS.sizes.laneTitle, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });

  var stats = Array.isArray(data.stats) ? data.stats : [];
  var statHeight = (leftArea.height - headerHeight) / Math.max(1, stats.length);

  stats.forEach(function(stat, i) {
    var y = leftArea.top + headerHeight + i * statHeight;
    var padding = layout.pxToPt(15);

    var labelShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, leftArea.left + padding, y + layout.pxToPt(5), leftArea.width - padding * 2, layout.pxToPt(18));
    labelShape.getFill().setTransparent(); labelShape.getBorder().setTransparent();
    setStyledText(labelShape, String(stat.label || ''), { size: 12, bold: true, color: CONFIG.COLORS.neutral_gray });

    var leftValueShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, leftArea.left + padding, y + layout.pxToPt(25), leftArea.width - padding * 2, layout.pxToPt(30));
    leftValueShape.getFill().setTransparent(); leftValueShape.getBorder().setTransparent();
    setStyledText(leftValueShape, String(stat.leftValue || ''), { size: 20, bold: true, align: SlidesApp.ParagraphAlignment.CENTER });

    var rightValueShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, rightArea.left + padding, y + layout.pxToPt(25), rightArea.width - padding * 2, layout.pxToPt(30));
    rightValueShape.getFill().setTransparent(); rightValueShape.getBorder().setTransparent();

    var trendColor = CONFIG.COLORS.text_primary;
    var trendSymbol = '';
    if (stat.trend === 'up')  { trendColor = adjustColorBrightness(CONFIG.COLORS.primary_color, 1.3); trendSymbol = ' ↗'; }
    if (stat.trend === 'down'){ trendColor = adjustColorBrightness(CONFIG.COLORS.primary_color, 0.7); trendSymbol = ' ↘'; }

    setStyledText(rightValueShape, String(stat.rightValue || '') + trendSymbol, { size: 20, bold: true, color: trendColor, align: SlidesApp.ParagraphAlignment.CENTER });
  });

  drawBottomBarAndFooter(slide, layout, pageNum);
}

// --- 8. レイアウト/描画ユーティリティ ---
function createLayoutManager(pageW_pt, pageH_pt) {
  var pxToPt = function(px){ return px * 0.75; };
  var baseW_pt = pxToPt(CONFIG.BASE_PX.W);
  var baseH_pt = pxToPt(CONFIG.BASE_PX.H);
  var scaleX = pageW_pt / baseW_pt;
  var scaleY = pageH_pt / baseH_pt;

  var getPositionFromPath = function(path){ return path.split('.').reduce(function(obj, key){ return obj[key]; }, CONFIG.POS_PX); };
  return {
    scaleX: scaleX, scaleY: scaleY, pageW_pt: pageW_pt, pageH_pt: pageH_pt, pxToPt: pxToPt,
    getRect: function(spec) {
      var pos = (typeof spec === 'string') ? getPositionFromPath(spec) : spec;
      var left_px = pos.left;
      if (pos.right !== undefined && pos.left === undefined) {
        left_px = CONFIG.BASE_PX.W - pos.right - pos.width;
      }
      return {
        left:   left_px !== undefined ? pxToPt(left_px) * scaleX : undefined,
        top:    pos.top !== undefined ? pxToPt(pos.top) * scaleY : undefined,
        width:  pos.width !== undefined ? pxToPt(pos.width) * scaleX : undefined,
        height: pos.height !== undefined ? pxToPt(pos.height) * scaleY : undefined
      };
    }
  };
}

function offsetRect(rect, dx, dy) {
  return { left: rect.left + (dx || 0), top: rect.top + (dy || 0), width: rect.width, height: rect.height };
}

function drawStandardTitleHeader(slide, layout, key, title) {
  var logoRect = layout.getRect(key + '.headerLogo');
  try {
    var logo = slide.insertImage(CONFIG.LOGOS.header);
    var asp = logo.getHeight() / logo.getWidth();
    logo.setLeft(logoRect.left).setTop(logoRect.top).setWidth(logoRect.width).setHeight(logoRect.width * asp);
  } catch (e) {}

  var titleRect = layout.getRect(key + '.title');
  var titleShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, titleRect.left, titleRect.top, titleRect.width, titleRect.height);
  setStyledText(titleShape, title || '', { size: CONFIG.FONTS.sizes.contentTitle, bold: true });

  var uRect = layout.getRect(key + '.titleUnderline');
  var u = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, uRect.left, uRect.top, uRect.width, uRect.height);
  u.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  u.getBorder().setTransparent();
}

function drawSubheadIfAny(slide, layout, key, subhead) {
  if (!subhead) return 0;
  var rect = layout.getRect(key + '.subhead');
  var box = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, rect.left, rect.top, rect.width, rect.height);
  setStyledText(box, String(subhead), { size: CONFIG.FONTS.sizes.subhead, color: CONFIG.COLORS.text_primary });
  return layout.pxToPt(36);
}

function drawBottomBar(slide, layout) {
  var barRect = layout.getRect('bottomBar');
  var bar = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, barRect.left, barRect.top, barRect.width, barRect.height);
  bar.getFill().setSolidFill(CONFIG.COLORS.primary_color);
  bar.getBorder().setTransparent();
}
function drawBottomBarAndFooter(slide, layout, pageNum) {
  drawBottomBar(slide, layout);
  addCucFooter(slide, layout, pageNum);
}

function addCucFooter(slide, layout, pageNum) {
  var leftRect = layout.getRect('footer.leftText');
  var leftShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, leftRect.left, leftRect.top, leftRect.width, leftRect.height);
  leftShape.getText().setText(String(CONFIG.FOOTER_TEXT));
  applyTextStyle(leftShape.getText(), { size: CONFIG.FONTS.sizes.footer, color: CONFIG.COLORS.text_primary });

  if (pageNum > 0) {
    var rightRect = layout.getRect('footer.rightPage');
    var rightShape = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, rightRect.left, rightRect.top, rightRect.width, rightRect.height);
    rightShape.getText().setText(String(pageNum));
    applyTextStyle(rightShape.getText(), { size: CONFIG.FONTS.sizes.footer, color: CONFIG.COLORS.primary_color, align: SlidesApp.ParagraphAlignment.END });
  }
}

function applyTextStyle(textRange, opt) {
  var style = textRange.getTextStyle();
  style.setFontFamily(CONFIG.FONTS.family);
  style.setForegroundColor(opt.color || CONFIG.COLORS.text_primary);
  style.setFontSize(opt.size || CONFIG.FONTS.sizes.body);
  style.setBold(opt.bold || false);
  if (opt.align) {
    try {
      textRange.getParagraphs().forEach(function(p){
        p.getRange().getParagraphStyle().setParagraphAlignment(opt.align);
      });
    } catch (e) {}
  }
}

function setStyledText(shapeOrCell, rawText, baseOpt) {
  var parsed = parseInlineStyles(String(rawText || ''));
  var tr = shapeOrCell.getText();
  tr.setText(parsed.output);
  applyTextStyle(tr, baseOpt || {});
  applyStyleRanges(tr, parsed.ranges);
}

function setBulletsWithInlineStyles(shape, points) {
  var joiner = '\n\n';
  var combined = '';
  var ranges = [];

  (points || []).forEach(function(pt, idx) {
    var parsed = parseInlineStyles(String(pt || ''));
    var bullet = '• ' + parsed.output;
    if (idx > 0) combined += joiner;
    var start = combined.length;
    combined += bullet;
    parsed.ranges.forEach(function(r) {
      ranges.push({ start: start + 2 + r.start, end: start + 2 + r.end, bold: r.bold, color: r.color });
    });
  });

  var tr = shape.getText();
  tr.setText(combined || '• —');
  applyTextStyle(tr, { size: CONFIG.FONTS.sizes.body });

  try {
    tr.getParagraphs().forEach(function(p){
      var ps = p.getRange().getParagraphStyle();
      ps.setLineSpacing(100);
      ps.setSpaceBelow(6);
    });
  } catch (e) {}
  applyStyleRanges(tr, ranges);
}

function parseInlineStyles(s) {
  var ranges = [];
  var out = '';
  for (var i = 0; i < s.length;) {
    if (s[i] === '[' && s[i+1] === '[') {
      var close = s.indexOf(']]', i + 2);
      if (close !== -1) {
        var content = s.substring(i + 2, close);
        var start = out.length;
        out += content;
        var end = out.length;
        ranges.push({ start: start, end: end, bold: true, color: CONFIG.COLORS.primary_color });
        i = close + 2; continue;
      }
    }
    if (s[i] === '*' && s[i+1] === '*') {
      var close2 = s.indexOf('**', i + 2);
      if (close2 !== -1) {
        var content2 = s.substring(i + 2, close2);
        var start2 = out.length;
        out += content2;
        var end2 = out.length;
        ranges.push({ start: start2, end: end2, bold: true });
        i = close2 + 2; continue;
      }
    }
    out += s[i]; i++;
  }
  return { output: out, ranges: ranges };
}

function applyStyleRanges(textRange, ranges) {
  ranges.forEach(function(r) {
    try {
      var sub = textRange.getRange(r.start, r.end);
      if (!sub) return;
      var st = sub.getTextStyle();
      if (r.bold) st.setBold(true);
      if (r.color) st.setForegroundColor(r.color);
    } catch (e) {}
  });
}

function normalizeImages(arr) {
  return (arr || []).map(function(v) {
    if (typeof v === 'string') return { url: v };
    if (v && typeof v.url === 'string') return { url: v.url, caption: v.caption || '' };
    return null;
  }).filter(function(x){ return !!x; }).slice(0, 6);
}

function renderImagesInArea(slide, layout, area, images) {
  if (!images || images.length === 0) return;
  var n = Math.min(6, images.length);
  var cols = 1, rows = 1;
  if (n === 1) { cols = 1; rows = 1; }
  else if (n === 2) { cols = 2; rows = 1; }
  else if (n <= 4) { cols = 2; rows = 2; }
  else { cols = 3; rows = 2; }

  var gap = layout.pxToPt(10);
  var cellW = (area.width - gap * (cols - 1)) / cols;
  var cellH = (area.height - gap * (rows - 1)) / rows;

  for (var i = 0; i < n; i++) {
    var r = Math.floor(i / cols);
    var c = i % cols;
    var left = area.left + c * (cellW + gap);
    var top  = area.top  + r * (cellH + gap);
    try {
      var img = slide.insertImage(images[i].url);
      var scale = Math.min(cellW / img.getWidth(), cellH / img.getHeight());
      var w = img.getWidth() * scale;
      var h = img.getHeight() * scale;
      img.setWidth(w).setHeight(h);
      img.setLeft(left + (cellW - w) / 2).setTop(top + (cellH - h) / 2);
    } catch(e) {}
  }
}

function isAgendaTitle(title) {
  var t = String(title || '').toLowerCase();
  return /(agenda|アジェンダ|目次|本日お伝えすること)/.test(t);
}

function buildAgendaFromSlideData() {
  var pts = [];
  slideData.forEach(function(d){
    if (d && d.type === 'section' && typeof d.title === 'string' && d.title.trim()) pts.push(d.title.trim());
  });
  if (pts.length > 0) return pts.slice(0, 5);
  var alt = [];
  slideData.forEach(function(d){
    if (d && d.type === 'content' && typeof d.title === 'string' && d.title.trim()) alt.push(d.title.trim());
  });
  return alt.slice(0, 5);
}

function drawNumberedItems(slide, layout, area, items) {
  var n = Math.max(1, items.length);
  var topPadding = layout.pxToPt(30);
  var bottomPadding = layout.pxToPt(10);
  var drawableHeight = area.height - topPadding - bottomPadding;
  var gapY = drawableHeight / Math.max(1, n - 1);
  var cx = area.left + layout.pxToPt(44);
  var top0 = area.top + topPadding;

  for (var i = 0; i < n; i++) {
    var cy = top0 + gapY * i;
    var sz = layout.pxToPt(28);
    var numBox = slide.insertShape(SlidesApp.ShapeType.RECTANGLE, cx - sz/2, cy - sz/2, sz, sz);
    numBox.getFill().setSolidFill(CONFIG.COLORS.primary_color);
    numBox.getBorder().setTransparent();
    var num = numBox.getText(); num.setText(String(i + 1));
    applyTextStyle(num, { size: 12, bold: true, color: CONFIG.COLORS.background_white, align: SlidesApp.ParagraphAlignment.CENTER });

    var cleanText = String(items[i] || '').replace(/^\s*\d+[\.\s]*/, '');
    var txt = slide.insertShape(SlidesApp.ShapeType.TEXT_BOX, cx + layout.pxToPt(28), cy - layout.pxToPt(16), area.width - layout.pxToPt(70), layout.pxToPt(32));
    setStyledText(txt, cleanText, { size: CONFIG.FONTS.sizes.processStep });
    try { txt.setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch(e){}
  }
}

function adjustColorBrightness(hexColor, factor) {
  var hex = hexColor.replace('#', '');
  var r = parseInt(hex.substr(0, 2), 16);
  var g = parseInt(hex.substr(2, 2), 16);
  var b = parseInt(hex.substr(4, 2), 16);
  var newR = Math.max(0, Math.min(255, Math.round(r * factor)));
  var newG = Math.max(0, Math.min(255, Math.round(g * factor)));
  var newB = Math.max(0, Math.min(255, Math.round(b * factor)));
  return '#' + ((1 << 24) + (newR << 16) + (newG << 8) + newB).toString(16).slice(1);
}