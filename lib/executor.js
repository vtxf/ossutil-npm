const { spawn } = require('child_process');
const fs = require('fs');
const { getExecutablePath } = require('./platform');

function executeOssutil(args) {
  const executablePath = getExecutablePath();
  
  if (!fs.existsSync(executablePath)) {
    console.error(`错误：找不到对应平台的ossutil二进制文件: ${executablePath}`);
    console.error('请检查npm包是否正确安装。');
    process.exit(1);
  }

  const platform = process.platform;
  
  if (platform !== 'win32') {
    try {
      fs.chmodSync(executablePath, '755');
    } catch (err) {
      console.warn(`警告：无法设置可执行权限: ${err.message}`);
    }
  }

  const ossutil = spawn(executablePath, args, {
    stdio: 'inherit'
  });

  ossutil.on('error', (err) => {
    console.error(`启动ossutil时出错: ${err.message}`);
    process.exit(1);
  });

  ossutil.on('exit', (code) => {
    process.exit(code || 0);
  });
}

module.exports = {
  executeOssutil
};