/*
  모든 좌표는 px 단위, 각도는 degree 단위.
  x: 오른쪽 / y: 아래쪽 / z: 관람자 쪽
  rx: X축 회전, ry: Y축 회전, rz: 평면 안에서의 방향 회전.
  이미지 경로는 index.html을 기준으로 작성합니다.
*/
"use strict";

/* 이미지 파일 경로 모음. 새 파일을 추가하거나 교체할 때 이 부분만 수정합니다. */
const IMAGE_FILES = {
  building: {
    glass: "./images/building/01_blue_glass_grid.jpg",
    tiles: "./images/building/02_blue_tiles_blinds.jpg",
    darkGlass: "./images/building/03_dark_blue_grid.jpg",
    metal: "./images/building/04_metal_glass_grid.jpg",
    concrete: "./images/building/05_concrete_window_grid.jpg",
    triangles: "./images/building/06_triangle_grid.jpg",
    circles: "./images/building/07_round_windows.jpg",
    orange: "./images/building/08_orange_window_grid.jpg",
    office: "./images/building/26_blue_white_office_grid.jpg",
    window31: "./images/building/31_original_window.png",
    skyWindow34: "./images/building/34_sky_window.jpg",
    frontWindow35: "./images/building/35_front_view_window.jpg",
    blueTile36: "./images/building/36_blue_tile_window.jpg",
    sliceWindow37: "./images/building/37_slice_window_2.png"
  },
  people: {
    woman: "./images/people/12_walking_woman_side_2.png",
    man: "./images/people/13_walking_man_back_2.png",
    pair: "./images/people/14_walking_pair_2.png",
    seated: "./images/people/15_sitting_man_2.png",
    cyclist: "./images/people/16_cyclist_yellow_2.png",
    overhead: "./images/people/17_walking_overhead_2.png",
    sittingCutout: "./images/people/25_sitting_person_cutout.png",
    oldMan32: "./images/people/32_original_walking_old_man_2.png",
    student33: "./images/people/33_original_walking_student_back_2.png"
  },
  extra: {
    crosswalk: "./images/extra/09_crosswalk_top.jpg",
    road: "./images/extra/10_crosswalk_road.jpg",
    paving: "./images/extra/11_old_square_pavers.jpg",
    orangeBus: "./images/extra/18_orange_bus.jpg",
    busStop: "./images/extra/19_empty_bus_stop.jpg",
    signal: "./images/extra/20_traffic_signal.png",
    tallSignal: "./images/extra/21_traffic_signal_tall.png",
    lamp: "./images/extra/22_street_lamp.png",
    busCutout: "./images/extra/23_bus_cutout.png",
    arrow: "./images/extra/24_arrow_sign.png",
    blueBus: "./images/extra/27_blue_bus_full_2.png",
    trafficPhoto: "./images/extra/28_traffic_light_photo_2.png",
    lampPhoto: "./images/extra/29_street_lamp_photo_2.png",
    yellowBus: "./images/extra/30_yellow_bus_full_2.png"
  }
};

/*
  모든 이미지 오브제의 배치값을 이곳에서 직접 관리합니다.

  id: 오브제마다 달라야 하는 고유 ID. 같은 이미지를 복사해도 ID는 새로 지정합니다.
  src: IMAGE_FILES의 이미지 파일 경로. 같은 경로를 여러 오브제가 공유할 수 있습니다.
  x, y, z: 3D 공간의 위치(px). x는 좌우, y는 위아래, z는 관람자와의 거리입니다.
  w, h: 이미지 평면의 가로/세로 크기(px)입니다.
  rx, ry, rz: X/Y/Z축 회전 각도(degree)입니다.
  opacity: 불투명도(0~1)입니다. 0은 완전 투명, 1은 완전 불투명입니다.
  grid: true면 격자 효과를 표시하고 false면 숨깁니다.
  visible: false면 오브제를 숨기고 true면 표시합니다.
  preserveRatio: true면 이미지 원본 비율을 유지하고, false면 w/h에 맞춰 채웁니다.
  crop: 같은 사진을 분할할 때 [background-size, background-position]을 지정합니다.
  cutout: 투명 PNG 오브젝트처럼 테두리 없이 표시할 때 true로 지정합니다.

  새 오브제를 추가할 때 아래 객체를 복사한 뒤 id와 수치만 바꾸면 됩니다.
  반복문이나 랜덤 배치는 사용하지 않으며, 모든 오브제는 독립적으로 수정됩니다.
*/
const PLANES = [
  // ==================== building ====================
  {
    id: "office-01", src: IMAGE_FILES.building.office,
    x: -101, y: -68, z: 10, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "0% 0%"]
  },
  {
    id: "office-02", src: IMAGE_FILES.building.office,
    x: 1, y: -68, z: -15, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "50% 0%"]
  },
  {
    id: "office-03", src: IMAGE_FILES.building.office,
    x: 103, y: -68, z: 18, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "100% 0%"]
  },
  {
    id: "office-04", src: IMAGE_FILES.building.office,
    x: -101, y: 34, z: -20, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "0% 100%"]
  },
  {
    id: "office-05", src: IMAGE_FILES.building.office,
    x: 1, y: 34, z: 24, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "50% 100%"]
  },
  {
    id: "office-06", src: IMAGE_FILES.building.office,
    x: 103, y: 34, z: -5, w: 96, h: 96,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "100% 100%"]
  },
    {
    id: "office-07-a", src: IMAGE_FILES.building.office,
    x: 0, y: -20, z: 0, w: 288, h: 192,
    rx: 0, ry: 0, rz: 0, opacity: .35, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "100% 100%"]
  },
   {
    id: "office-07-b", src: IMAGE_FILES.building.office,
    x: 0, y: -20, z: -25, w: 288, h: 192,
    rx: 0, ry: 0, rz: 0, opacity: .35, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "100% 100%"]
  },
   {
    id: "office-07-c", src: IMAGE_FILES.building.office,
    x: 0, y: -20, z:25, w: 288, h: 192,
    rx: 0, ry: 0, rz: 0, opacity: .35, grid: false, visible: true, preserveRatio: false,
    crop: ["300% 200%", "100% 100%"]
  },
  {
    id: "glass-01", src: IMAGE_FILES.building.glass,
    x: -198, y: -73, z: 4, w: 94, h: 196,
    rx: 0, ry: -90, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "metal-01", src: IMAGE_FILES.building.metal,
    x: -203, y: 66, z: -26, w: 94, h: 94,
    rx: 0, ry: -90, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "concrete-01", src: IMAGE_FILES.building.concrete,
    x: -245, y: -130, z: -13, w: 92, h: 94,
    rx: 0, ry: 0, rz: 90, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "road-01", src: IMAGE_FILES.extra.road,
    x: -258, y: 5, z: 22, w: 108, h: 196,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "dark-glass-01", src: IMAGE_FILES.building.darkGlass,
    x: 205, y: -73, z: -3, w: 102, h: 198,
    rx: 0, ry: 90, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "triangles-01", src: IMAGE_FILES.building.triangles,
    x: 202, y: 75, z: 17, w: 100, h: 96,
    rx: 0, ry: 90, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "tiles-01", src: IMAGE_FILES.building.tiles,
    x: 256, y: -110, z: 25, w: 103, h: 140,
    rx: 0, ry: 0, rz: 90, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "orange-01", src: IMAGE_FILES.building.orange,
    x: 203, y: 151, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
    {
    id: "orange-02", src: IMAGE_FILES.building.orange,
    x: -27, y: 151, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "orange-03", src: IMAGE_FILES.building.orange,
    x: 88, y: 233, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
   {
    id: "orange-04", src: IMAGE_FILES.building.orange,
    x: 203, y: 233, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
   {
    id: "orange-05", src: IMAGE_FILES.building.orange,
    x: -27, y: 233, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "paving-ceiling-01", src: IMAGE_FILES.extra.paving,
    x: -101, y: -170, z: -10, w: 194, h: 100,
    rx: 90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "glass-ceiling-01", src: IMAGE_FILES.building.glass,
    x: 91, y: -171, z: 14, w: 180, h: 105,
    rx: 90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "circles-01", src: IMAGE_FILES.building.circles,
    x: 21, y: 15, z: -193, w: 130, h: 300,
    rx: 90, ry: 90, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "window-31-a", src: IMAGE_FILES.building.window31,
    x: -120, y: -300, z: -55, w: 170, h:140,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
   {
    id: "window-31-b", src: IMAGE_FILES.building.window31,
    x: -145, y: -210, z: -35, w: 140, h: 120,
    rx: 30, ry: 0, rz: 90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "sky-window-34", src: IMAGE_FILES.building.skyWindow34,
    x: 470, y: -185, z: -23, w: 110, h: 90,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  // 35: 수직 창문 파사드를 반복해 하나의 벽과 통로처럼 읽히게 배치
  {
    id: "front-window-35-a", src: IMAGE_FILES.building.frontWindow35,
    x: 350, y: -150, z: -72, w: 76, h: 150,
    rx: 0, ry: 0, rz: 0, opacity: .92, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "front-window-35-b", src: IMAGE_FILES.building.frontWindow35,
    x: 350, y: 5, z: -60, w: 76, h: 150,
    rx: 0, ry: 0, rz: 180, opacity: .78, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "front-window-35-c", src: IMAGE_FILES.building.frontWindow35,
    x: 350, y: 160, z: -48, w: 76, h: 150,
    rx: 0, ry: 0, rz: 0, opacity: .64, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "front-window-35-d", src: IMAGE_FILES.building.frontWindow35,
    x: 430, y: -72, z: -92, w: 62, h: 122,
    rx: 0, ry: 18, rz: 0, opacity: .52, grid: false, visible: true, preserveRatio: false
  },

  // 36: 청색 타일 창을 바닥·천장·측면으로 교차시켜 중력 방향을 흔듦
  {
    id: "blue-tile-36-floor", src: IMAGE_FILES.building.blueTile36,
    x: 360, y: 190, z: 28, w: 170, h: 72,
    rx: -90, ry: 0, rz: 0, opacity: .82, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "blue-tile-36-ceiling", src: IMAGE_FILES.building.blueTile36,
    x: 360, y: -190, z: 12, w: 170, h: 72,
    rx: 90, ry: 0, rz: 180, opacity: .62, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "blue-tile-36-wall", src: IMAGE_FILES.building.blueTile36,
    x: 430, y: 10, z: -82, w: 82, h: 170,
    rx: 0, ry: 90, rz: 0, opacity: .7, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "blue-tile-36-cross", src: IMAGE_FILES.building.blueTile36,
    x: 515, y: 10, z: -34, w: 62, h: 130,
    rx: 0, ry: -90, rz: 90, opacity: .48, grid: false, visible: true, preserveRatio: false
  },

  // 37: 건축 단면을 얇은 대각선 조각으로 반복해 떠 있는 구조를 만듦
  {
    id: "slice-window-37-a", src: IMAGE_FILES.building.sliceWindow37,
    x: 245, y: -190, z: 82, w: 158, h: 54,
    rx: 0, ry: 0, rz: 16, opacity: .86, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "slice-window-37-b", src: IMAGE_FILES.building.sliceWindow37,
    x: 335, y: -82, z: 60, w: 158, h: 54,
    rx: 0, ry: 0, rz: -16, opacity: .72, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "slice-window-37-c", src: IMAGE_FILES.building.sliceWindow37,
    x: 425, y: 26, z: 38, w: 158, h: 54,
    rx: 0, ry: 0, rz: 16, opacity: .58, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "slice-window-37-d", src: IMAGE_FILES.building.sliceWindow37,
    x: 515, y: 134, z: 16, w: 158, h: 54,
    rx: 0, ry: 0, rz: -16, opacity: .44, grid: false, visible: true, preserveRatio: true, cutout: true
  },

  // ==================== people ====================
  {
    id: "pair-01", src: IMAGE_FILES.people.pair,
    x: 251, y: 20, z: -14, w: 100, h: 155,
    rx: 0, ry: 0, rz: 90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "overhead-01", src: IMAGE_FILES.people.overhead,
    x: 96, y: -214, z: 10, w: 96, h: 82,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "woman-01", src: IMAGE_FILES.people.woman,
    x: -248, y: 144, z: 5, w: 90, h: 130,
    rx: 0, ry: 0, rz: -90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "cyclist-01", src: IMAGE_FILES.people.cyclist,
    x: -26, y: 11, z: -112, w: 144, h: 84,
    rx: 0, ry: 59, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "man-01", src: IMAGE_FILES.people.man,
    x: 95, y: -41, z: 105, w: 64, h: 115,
    rx: 0, ry: 0, rz: -90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "old-man-32", src: IMAGE_FILES.people.oldMan32,
    x: 360, y: -55, z: -20, w: 82, h: 140,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "student-33", src: IMAGE_FILES.people.student33,
    x: 221, y: 181, z: 20, w: 62, h: 120,
    rx: -90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },

  // ==================== extra ====================
  {
    id: "crosswalk-01", src: IMAGE_FILES.extra.crosswalk,
    x: -102, y: 135, z: 23, w: 194, h: 122,
    rx: -90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "paving-floor-01", src: IMAGE_FILES.extra.paving,
    x: 101, y: 136, z: 30, w: 194, h: 120,
    rx: -90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "blue-bus-01", src: IMAGE_FILES.extra.blueBus,
    x: -101, y: 158, z: 22, w: 250, h: 125,
    rx: 180, ry: 147, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "bus-stop-01", src: IMAGE_FILES.extra.busStop,
    x: 88, y: 172, z: -20, w: 158, h: 88,
    rx: 0, ry: 0, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "arrow-01", src: IMAGE_FILES.extra.arrow,
    x: 29, y: -112, z: 80, w: 102, h: 62,
    rx: 0, ry: 0, rz: -90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
    {
    id: "arrow-02", src: IMAGE_FILES.extra.arrow,
    x: -45, y: 119, z: 80, w: 50, h: 30,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "lamp-photo-01", src: IMAGE_FILES.extra.lampPhoto,
    x: 185, y: -193, z: -35, w: 62, h: 101,
    rx: 0, ry: 90, rz: 180, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "traffic-photo-01", src: IMAGE_FILES.extra.trafficPhoto,
    x: -217, y: 0, z: 44, w: 58, h: 104,
    rx: 0, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "traffic-photo-02", src: IMAGE_FILES.extra.trafficPhoto,
    x: -217, y: 0, z: 44, w: 58, h: 104,
    rx: 90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
    {
    id: "yellowBus-02-a", src: IMAGE_FILES.extra.yellowBus,
    x: -440, y: -10, z: -82, w: 190, h: 82,
    rx: 0, ry: 0, rz: -90, opacity: .62, grid: false, visible: true, preserveRatio: true, cutout: true
  },
   {
    id: "yellowBus-02-b", src: IMAGE_FILES.extra.yellowBus,
    x: -450, y: 0, z: -72, w: 190, h: 82,
    rx: 0, ry: 0, rz: -90, opacity: .62, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "yellowBus-02-c", src: IMAGE_FILES.extra.yellowBus,
    x: -460, y: 10, z: -62, w: 190, h: 82,
    rx: 0, ry: 0, rz: -90, opacity: .62, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "yellowBus-01", src: IMAGE_FILES.extra.yellowBus,
    x: -230, y: 10, z: 38, w: 190, h: 82,
    rx: 0, ry: 180, rz: 70, opacity: .8, grid: false, visible: true, preserveRatio: true, cutout: true
  },

  // ==================== 확장 오브제: 기존 배치는 유지하고 새 이미지들만 외곽에 추가 ====================
  // people: 외곽에 다른 중력 방향의 인물을 배치해 중심 공간을 확장
  {
    id: "seated-15-extension-a", src: IMAGE_FILES.people.seated,
    x: -370, y: -165, z: 34, w: 126, h: 84,
    rx: 0, ry: 0, rz: -12, opacity: .82, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "seated-15-extension-b", src: IMAGE_FILES.people.seated,
    x: -370, y: 20, z: -18, w: 96, h: 66,
    rx: 0, ry: 180, rz: 168, opacity: .56, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "sitting-cutout-25-extension-01", src: IMAGE_FILES.people.sittingCutout,
    x: 330, y: -130, z: -101, w: 79, h: 60,
    rx: 0, ry: 90, rz: 90, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "sitting-cutout-25-extension-02", src: IMAGE_FILES.people.sittingCutout,
    x: 330, y: -130, z: -101, w: 79, h: 60,
    rx: 90, ry: 0, rz: 0, opacity: 1, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  // extra: 교통·신호·가로등을 양쪽 외곽에 세워 도시 구조가 바깥으로 이어지게 구성
  {
    id: "orange-bus-18-extension", src: IMAGE_FILES.extra.orangeBus,
    x: -420, y: 270, z: -70, w: 190, h: 92,
    rx: 0, ry: 0, rz: 90, opacity: .72, grid: false, visible: true, preserveRatio: false
  },
  {
    id: "signal-20-extension", src: IMAGE_FILES.extra.signal,
    x: -405, y: -285, z: 18, w: 58, h: 116,
    rx: 0, ry: 0, rz: 8, opacity: .86, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "tall-signal-21-extension", src: IMAGE_FILES.extra.tallSignal,
    x: 625, y: -185, z: -24, w: 58, h: 148,
    rx: 0, ry: 0, rz: -10, opacity: .72, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "lamp-22-extension", src: IMAGE_FILES.extra.lamp,
    x: 635, y: 35, z: 58, w: 42, h: 122,
    rx: 0, ry: 18, rz: 0, opacity: .82, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "bus-cutout-23-extension", src: IMAGE_FILES.extra.busCutout,
    x: 620, y: 205, z: 42, w: 154, h: 96,
    rx: 0, ry: -12, rz: 0, opacity: .9, grid: false, visible: true, preserveRatio: true, cutout: true
  },
  {
    id: "yellow-bus-30-extension", src: IMAGE_FILES.extra.yellowBus,
    x: -430, y: -20, z: -92, w: 190, h: 82,
    rx: 0, ry: 0, rz: -90, opacity: .62, grid: false, visible: true, preserveRatio: true, cutout: true
  }
];

/*
  기존 핵심 공간 그룹을 주변에 반복 배치합니다.
  31~37 반복 이미지와 별도 확장 오브제는 이 그룹에 포함하지 않습니다.
  seed를 고정한 의사 랜덤을 사용하므로 새로고침해도 같은 공간 구성이 유지됩니다.
*/
const BASE_GROUP_IDS = [
  "office-01", "office-02", "office-03", "office-04", "office-05", "office-06",
  "glass-01", "metal-01", "concrete-01", "road-01", "dark-glass-01",
  "triangles-01", "tiles-01", "pair-01", "orange-01", "paving-ceiling-01",
  "glass-ceiling-01", "overhead-01", "crosswalk-01", "paving-floor-01",
  "blue-bus-01", "woman-01", "bus-stop-01", "arrow-01", "lamp-photo-01",
  "traffic-photo-01", "cyclist-01", "man-01", "circles-01"
];

const GROUP_LAYOUTS = [
  {id: "west",  x: -390, y: -210, z: -360, seed: 31},
  {id: "east",  x: 390,  y: -220, z: 260,  seed: 47, scale: 1.02, opacity: 1},
  {id: "south-west", x: -420, y: 225, z: -520, seed: 59, scale: 1.16, opacity: 1},
  {id: "south-east", x: 425, y: 235, z: 420, seed: 73},
  {id: "ceiling", x: 20, y: -330, z: -720, seed: 89}
];

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function addSurroundingGroups() {
  const basePlanes = PLANES.filter(plane => BASE_GROUP_IDS.includes(plane.id));

  GROUP_LAYOUTS.forEach(layout => {
    const random = seededRandom(layout.seed);
    const groupScale = layout.scale ?? (.42 + random() * .22);
    const groupRx = Math.round(-24 + random() * 48);
    const groupRy = Math.round(-70 + random() * 140);
    const groupRz = Math.round(-28 + random() * 56);
    const groupOpacity = layout.opacity ?? (.42 + random() * .32);

    basePlanes.forEach((base, index) => {
      // 2·3번째 그룹은 기준 그룹보다 작아지지 않도록 1 이상으로 변형합니다.
      const variation = layout.scale ? 1 + random() * .12 : .92 + random() * .16;
      const localScale = groupScale * variation;
      const depthJitter = Math.round((random() - .5) * 36);
      const angleJitter = Math.round((random() - .5) * 16);

      PLANES.push({
        ...base,
        id: `group-${layout.id}-${String(index + 1).padStart(2, "0")}-${base.id}`,
        x: Math.round(layout.x + base.x * groupScale),
        y: Math.round(layout.y + base.y * groupScale),
        z: Math.round(layout.z + base.z * groupScale + depthJitter),
        w: Math.round(base.w * localScale),
        h: Math.round(base.h * localScale),
        rx: Math.round((base.rx || 0) + groupRx + angleJitter),
        ry: Math.round((base.ry || 0) + groupRy),
        rz: Math.round((base.rz || 0) + groupRz + angleJitter),
        opacity: groupOpacity === 1 ? 1 : Number((Math.min(1, (base.opacity ?? 1) * groupOpacity).toFixed(2)))
      });
    });
  });
}

addSurroundingGroups();

const viewport = document.getElementById("viewport");
const world = document.getElementById("world");
const loading = document.getElementById("loading");
const tip = document.getElementById("drag-tip");
const viewState = document.getElementById("view-state");
const autoButton = document.getElementById("auto-rotate");
const zoomIn = document.getElementById("zoom-in");
const zoomOut = document.getElementById("zoom-out");
const resetButton = document.getElementById("reset");

const INITIAL = {x: 20, y: 22, zoom: 0.9};
const MIN_ZOOM = .25;
const MAX_ZOOM = 5.2;
const state = {...INITIAL, fit: 1, auto: false};
const activePointers = new Map();
let startGesture = null;
let autoId = 0;
let lastFrame = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const angle = (v) => ((v % 360) + 360) % 360;

function createPlane(p) {
  const el = document.createElement("div");
  const assetPath = p.src || "";
  const isPngAsset = assetPath.toLowerCase().endsWith(".png");
  const isObject = p.cutout || isPngAsset;
  // PNG는 파일 자체의 투명도를 그대로 사용하고, CSS 배경을 추가하지 않습니다.
  el.className = "plane" + (isObject ? " object" : "") + (p.preserveRatio ? " preserve-ratio" : "") +
    (p.grid === true ? " grid-enabled" : "") + (p.visible === false ? " is-hidden" : "");
  el.dataset.id = p.id;
  el.style.width = p.w + "px";
  el.style.height = p.h + "px";
  el.style.opacity = String(clamp(p.opacity ?? 1, 0, 1));
  el.style.left = (-p.w / 2) + "px";
  el.style.top = (-p.h / 2) + "px";
  el.style.transform =
    `translate3d(${p.x}px, ${p.y}px, ${p.z || 0}px) rotateX(${p.rx || 0}deg) rotateY(${p.ry || 0}deg) rotateZ(${p.rz || 0}deg)`;
  // 양면을 각각 그리므로 뒷면이 보이는 각도에서도 사진이 보입니다.
  ["front", "back"].forEach(side => {
    const face = document.createElement("div");
    face.className = "surface " + side;
    if (p.src) face.style.backgroundImage = `url("${p.src}")`;
    if (p.crop) {
      face.style.backgroundSize = p.crop[0];
      face.style.backgroundPosition = p.crop[1];
    }
    el.append(face);
  });
  return el;
}

function render() {
  world.style.transform = `scale(${state.fit * state.zoom}) rotateX(${state.x}deg) rotateY(${state.y}deg)`;
  viewState.textContent = `X ${Math.round(angle(state.x)) % 360}° / Y ${Math.round(angle(state.y)) % 360}°`;
  zoomIn.disabled = state.zoom >= MAX_ZOOM - .001;
  zoomOut.disabled = state.zoom <= MIN_ZOOM + .001;
}

function fitScene() {
  // 작품은 약 620×490px. 작은 화면에서도 3D 조각들이 화면 안에 들어오게 축소.
  state.fit = Math.max(.15, Math.min(viewport.clientWidth / 780, viewport.clientHeight / 570, 1.65));
  render();
}

function hideTip() { tip.classList.add("hidden"); }

function stopAuto() {
  state.auto = false;
  autoButton.setAttribute("aria-pressed", "false");
  if (autoId) cancelAnimationFrame(autoId);
  autoId = 0;
  lastFrame = 0;
}

function tick(now) {
  if (!state.auto) return;
  if (lastFrame) {
    const dt = Math.min((now - lastFrame) / 1000, .04);
    state.y = angle(state.y + dt * 12);
    render();
  }
  lastFrame = now;
  autoId = requestAnimationFrame(tick);
}

function setZoom(next) {
  state.zoom = clamp(next, MIN_ZOOM, MAX_ZOOM);
  render();
}

function resetView() {
  stopAuto();
  state.x = INITIAL.x;
  state.y = INITIAL.y;
  state.zoom = INITIAL.zoom;
  render();
}

// 두 포인터 사이 거리. 모바일 핀치 줌에 사용.
function distanceBetweenPointers() {
  const [a,b] = [...activePointers.values()];
  return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
}

function beginGesture() {
  if (activePointers.size >= 2) {
    startGesture = {kind:"pinch", distance:Math.max(1,distanceBetweenPointers()), zoom:state.zoom};
  } else if (activePointers.size === 1) {
    const point = activePointers.values().next().value;
    startGesture = {kind:"drag", px:point.x, py:point.y, x:state.x, y:state.y};
  } else startGesture = null;
}

viewport.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  event.preventDefault();
  viewport.focus({preventScroll:true});
  stopAuto();
  hideTip();
  activePointers.set(event.pointerId, {x:event.clientX, y:event.clientY});
  viewport.setPointerCapture(event.pointerId);
  beginGesture();
});

viewport.addEventListener("pointermove", event => {
  if (!activePointers.has(event.pointerId)) return;
  activePointers.set(event.pointerId, {x:event.clientX, y:event.clientY});
  if (startGesture?.kind === "pinch") {
    setZoom(startGesture.zoom * distanceBetweenPointers() / startGesture.distance);
  } else if (startGesture?.kind === "drag") {
    state.y = angle(startGesture.y + (event.clientX - startGesture.px) * .5);
    state.x = angle(startGesture.x - (event.clientY - startGesture.py) * .5);
    render();
  }
});

function endPointer(event) {
  activePointers.delete(event.pointerId);
  beginGesture();
}
viewport.addEventListener("pointerup", endPointer);
viewport.addEventListener("pointercancel", endPointer);
viewport.addEventListener("lostpointercapture", endPointer);

viewport.addEventListener("wheel", event => {
  event.preventDefault();
  hideTip();
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 300 : 1);
  setZoom(state.zoom * Math.exp(-delta * .0015));
}, {passive:false});

viewport.addEventListener("keydown", event => {
  const step = 12;
  if (!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","+","=","-","0","Home"].includes(event.key)) return;
  event.preventDefault();
  stopAuto();
  hideTip();
  if (event.key === "ArrowUp") state.x += step;
  if (event.key === "ArrowDown") state.x -= step;
  if (event.key === "ArrowLeft") state.y -= step;
  if (event.key === "ArrowRight") state.y += step;
  if (event.key === "+" || event.key === "=") setZoom(state.zoom * 1.12);
  if (event.key === "-") setZoom(state.zoom / 1.12);
  if (event.key === "0" || event.key === "Home") resetView();
  render();
});

zoomIn.addEventListener("click", () => { hideTip(); setZoom(state.zoom * 1.15); });
zoomOut.addEventListener("click", () => { hideTip(); setZoom(state.zoom / 1.15); });
resetButton.addEventListener("click", resetView);
autoButton.addEventListener("click", () => {
  if (state.auto) { stopAuto(); return; }
  hideTip();
  state.auto = true;
  autoButton.setAttribute("aria-pressed", "true");
  autoId = requestAnimationFrame(tick);
});

// 실제 사용되는 이미지가 로드된 후 작품 생성. 존재하지 않는 파일도 다른 조각을 막지 않음.
async function init() {
  const sources = [...new Set(PLANES.map(p => p.src).filter(Boolean))];
  await Promise.all(sources.map(src => new Promise(resolve => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = () => { console.warn("이미지를 찾을 수 없음:", src); resolve(); };
    image.src = src;
  })));
  world.replaceChildren(...PLANES.map(createPlane));
  loading.hidden = true;
  fitScene();
}
if ("ResizeObserver" in window) new ResizeObserver(fitScene).observe(viewport);
else window.addEventListener("resize", fitScene);
fitScene();
init();
