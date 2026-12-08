/**
 * ============================================================================
 * GOOGLE APPS SCRIPT UNTUK RSVP UNDANGAN PERNIKAHAN -> GOOGLE SPREADSHEET
 * ============================================================================
 *
 * CARA PASANG (HANYA 2 MENIT):
 * 1. Buat Google Spreadsheet baru di https://sheets.new
 * 2. Beri nama kolom di Baris 1 (A1 sampai E1):
 *    A1: Timestamp | B1: Nama | C1: Kehadiran | D1: Ucapan | E1: Tamu_Undangan
 * 3. Klik menu "Extensions" (Ekstensi) -> "Apps Script".
 * 4. Hapus semua kode di dalamnya, lalu COPY & PASTE seluruh kode di file ini.
 * 5. Klik tombol "Deploy" (Terapkan) di kanan atas -> "New deployment" (Deployment baru).
 * 6. Pilih jenis "Web app":
 *    - Execute as (Jalankan sebagai): "Me" (Saya)
 *    - Who has access (Siapa yang memiliki akses): "Anyone" (Siapa saja)
 * 7. Klik "Deploy", lalu copy URL Web App (`https://script.google.com/macros/s/.../exec`).
 * 8. Buka file `script.js` di folder `Ari`, lalu paste URL tersebut ke variabel:
 *    `const GOOGLE_SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/.../exec";`
 */

const SPREADSHEET_ID = "1hIts5UTT_7t85H1qc1YzlT8jTvF87sK1jJmIkZGHNTM";
const SHEET_NAME = "Sheet1";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    // Buat header otomatis jika baris 1 masih kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Nama", "Kehadiran", "Ucapan", "Link Tamu"]);
    }

    const params = e.parameter || {};
    const timestamp = params.timestamp || new Date().toLocaleString("id-ID");
    const nama = params.nama || "Tamu Undangan";
    const kehadiran = params.kehadiran || "Hadir";
    const ucapan = params.ucapan || "";
    const linkTamu = params.link_tamu || "";

    sheet.appendRow([timestamp, nama, kehadiran, ucapan, linkTamu]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", message: "RSVP berhasil disimpan ke Spreadsheet" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const rows = sheet.getDataRange().getValues();

    if (rows.length <= 1) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: "success", data: [] })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Ambil data dari baris terbaru ke terlama (skip baris header)
    const data = rows
      .slice(1)
      .reverse()
      .map(function (row) {
        return {
          timestamp: row[0],
          nama: row[1],
          kehadiran: row[2],
          ucapan: row[3],
          link_tamu: row[4]
        };
      });

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success", data: data })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
