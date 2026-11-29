function doGet(e) {
  return HtmlService.createHtmlOutputFromFile("index")
    .setTitle("A Mikulás titkos könyvtára")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
