// DOM元素
const codeTypeSelect = document.getElementById('codeType');
const codeBlockInput = document.getElementById('codeBlockInput');
const codeLinkInput = document.getElementById('codeLinkInput');
const codeContent = document.getElementById('codeContent');
const codeUrl = document.getElementById('codeUrl');
const saveToDb = document.getElementById('saveToDb');
const importBtn = document.getElementById('importBtn');
const statusMessage = document.getElementById('statusMessage');
const closeBtn = document.getElementById('closeBtn');
const switchSaveBtn = document.getElementById('switchSaveBtn');

// 关闭弹窗
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        window.close();
    });
}

// 切换输入类型
codeTypeSelect.addEventListener('change', (e) => {
    const selectedType = e.target.value;

    if (selectedType === 'block') {
        codeBlockInput.classList.remove('hidden');
        codeLinkInput.classList.add('hidden');
        switchSaveBtn.classList.add('hidden');
        codeContent.focus();
    } else {
        codeBlockInput.classList.add('hidden');
        codeLinkInput.classList.remove('hidden');
        switchSaveBtn.classList.remove('hidden');
        codeUrl.focus();
    }
});

// 显示状态消息
function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.classList.remove('hidden');

    setTimeout(() => {
        statusMessage.classList.add('hidden');
    }, 3000);
}

// 导入按钮点击事件
importBtn.addEventListener('click', async () => {
    const type = codeTypeSelect.value;
    let shouldSave = saveToDb.checked;

    let content = '';
    let name = '';

    if (type === 'block') {
        content = codeContent.value.trim();
        name = '代码块_' + new Date().toLocaleTimeString();
        shouldSave = false;
        if (!content) {
            showStatus('请输入代码内容', 'error');
            return;
        }
    } else {
        content = codeUrl.value.trim();
        name = '代码链接_' + new Date().toLocaleTimeString();
        if (!content) {
            showStatus('请输入代码链接', 'error');
            return;
        }

        // 验证URL格式
        try {
            new URL(content);
        } catch (e) {
            showStatus('请输入有效的URL', 'error');
            return;
        }
    }

    // 禁用按钮防止重复点击
    importBtn.disabled = true;
    importBtn.textContent = '导入中...';

    try {
       chrome.runtime.sendMessage({
                type: 'CHROME_MESSAGE_TYPE_EXECUTE_CODE',
                data: {
                    name: content,
                    options: {
                        isSave: shouldSave,
                        type
                    }
                }
            }, (response) => {
                if (response?.success) {
                    showStatus('导入成功');
                } else {
                    showStatus('导入失败: ' + response?.error);
                }
            });
    } catch (error) {
        showStatus('操作失败: ' + error.message, 'error');
    } finally {
        importBtn.disabled = false;
        importBtn.textContent = '导入代码';
    }
});

// 监听输入框回车事件
codeContent.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        importBtn.click();
    }
});

codeUrl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        importBtn.click();
    }
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', () => {
    codeContent.focus();
});
