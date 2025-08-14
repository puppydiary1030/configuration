// 切换电子设备类型标签
function switchTab(tabName) {
    // 获取所有标签按钮
    const tabs = document.querySelectorAll('.tab');
    
    // 移除所有标签的激活状态
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 根据点击的标签添加激活状态
    const targetTab = event?.target;
    if (targetTab) {
        targetTab.classList.add('active');
    } else {
        // 如果没有事件对象（例如从其他函数调用），则手动选择对应标签
        const tabToActivate = document.querySelector(`.tab[onclick="switchTab('${tabName}')"]`);
        if (tabToActivate) {
            tabToActivate.classList.add('active');
        }
    }
    
    // 获取所有内容区域
    const phoneGuideSection = document.getElementById('phone-guide-section');
    const phoneSection = document.getElementById('phone-section');
    const laptopSection = document.getElementById('laptop-section');
    const laptopGuideSection = document.getElementById('laptop-guide-section');
    
    // 隐藏所有区域
    if (phoneGuideSection) phoneGuideSection.style.display = 'none';
    if (phoneSection) phoneSection.style.display = 'none';
    if (laptopSection) laptopSection.style.display = 'none';
    if (laptopGuideSection) laptopGuideSection.style.display = 'none';
    
    // 根据标签显示对应区域
    if (tabName === 'phone-guide') {
        if (phoneGuideSection) phoneGuideSection.style.display = 'block';
        console.log('切换到了解手机配置页面');
    } else if (tabName === 'phone') {
        if (phoneSection) phoneSection.style.display = 'block';
        console.log('切换到手机页面');
    } else if (tabName === 'laptop') {
        if (laptopSection) laptopSection.style.display = 'block';
        console.log('切换到笔记本电脑页面');
    } else if (tabName === 'laptop-guide') {
        if (laptopGuideSection) laptopGuideSection.style.display = 'block';
        console.log('切换到了解电脑配置页面');
    }
}

// 页面加载完成后，默认显示了解手机配置板块
document.addEventListener('DOMContentLoaded', function() {
    // 设置"了解手机配置"标签为激活状态
    const phoneGuideTab = document.querySelector('.tab[onclick="switchTab(\'phone-guide\')"]');
    if (phoneGuideTab) {
        phoneGuideTab.classList.add('active');
    }
    
    // 显示了解手机配置板块
    const phoneGuideSection = document.getElementById('phone-guide-section');
    if (phoneGuideSection) {
        phoneGuideSection.style.display = 'block';
    }
    
    // 确保调用switchTab来初始化显示
    switchTab('phone-guide');
});

// 显示特定手机品牌区域
function showBrand(brand) {
    // 移除所有手机品牌卡片的选中状态
    const brandCards = document.querySelectorAll('#phone-section .brand-card');
    brandCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // 为当前点击的品牌卡片添加选中状态
    const targetCard = event?.target?.closest('.brand-card');
    if (targetCard) {
        targetCard.classList.add('active');
    }
    
    // 隐藏所有手机品牌区域
    const brandSections = document.querySelectorAll('#phone-section .series-container');
    brandSections.forEach(section => {
        section.style.display = 'none';
    });
    
    // 显示选中的手机品牌区域
    const selectedSection = document.getElementById(brand + '-section');
    if (selectedSection) {
        selectedSection.style.display = 'block';
    }
    
    console.log('显示 ' + brand + ' 手机品牌配置');
}

// 显示特定笔记本电脑品牌区域
function showLaptopBrand(brand) {
    // 移除所有笔记本电脑品牌卡片的选中状态
    const laptopBrandCards = document.querySelectorAll('#laptop-section .brand-card');
    laptopBrandCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // 为当前点击的品牌卡片添加选中状态
    const targetCard = event?.target?.closest('.brand-card');
    if (targetCard) {
        targetCard.classList.add('active');
    }
    
    // 隐藏所有笔记本电脑品牌区域
    const laptopSections = document.querySelectorAll('#laptop-section .series-container');
    laptopSections.forEach(section => {
        section.style.display = 'none';
    });
    
    // 显示选中的笔记本电脑品牌区域
    const selectedSection = document.getElementById(brand + '-laptop-section');
    if (selectedSection) {
        selectedSection.style.display = 'block';
    }
    
    console.log('显示 ' + brand + ' 笔记本电脑品牌配置');
}

