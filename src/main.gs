/**
 * 學員活動登記表單 - Main Entry Point
 * 讓學員能進到連結登記查詢取消異動活動
 */

function doGet() {
  // Main web app entry point
  return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('學員活動登記表單');
}

function doPost() {
  // Handle form submissions
  // TODO: Implement form handling logic
}