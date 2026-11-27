'use strict';

const omakeButton = document.getElementById('omake');
const omakeArea = document.getElementById('omake-area');

if (omakeButton && omakeArea) {
  omakeButton.addEventListener('click', () => {
    const omakeMessage = document.createElement('p');
    omakeMessage.textContent = '今後の更新予定: 1. 資格取得欄の情報を充実させる 2.JavaScriptの学習を進めて、より質の高いアプリケーションを作成する';
    omakeArea.appendChild(omakeMessage);

    omakeButton.disabled = true;
  });
}