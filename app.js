// Main Application - Plum Blossom Numerology Fortune Telling
// 梅花易数占卜应用主程序

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const formSection = document.getElementById('form-section');
    const loadingSection = document.getElementById('loading-section');
    const resultSection = document.getElementById('result-section');
    const divinationForm = document.getElementById('divination-form');
    const restartBtn = document.getElementById('restart-btn');
    
    // Form submission handler
    divinationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            gender: document.querySelector('input[name=\'gender\']:checked').value,
            birthdate: document.getElementById('birthdate').value,
            birthtime: parseInt(document.getElementById('birthtime').value)
        };
        
        // Parse birthdate
        const birthDate = new Date(formData.birthdate);
        const year = birthDate.getFullYear();
        const month = birthDate.getMonth() + 1;
        const day = birthDate.getDate();
        const hour = formData.birthtime;
        
        // Show loading
        showLoading();
        
        // Simulate calculation delay for ritual effect
        setTimeout(function() {
            try {
                // Perform calculation
                const result = numerology.calculate({
                    name: formData.name,
                    gender: formData.gender,
                    year: year,
                    month: month,
                    day: day,
                    hour: hour
                });
                
                // Display results
                displayResults(result);
                
                // Hide loading, show results
                hideLoading();
                showResults();
            } catch (error) {
                console.error('Calculation error:', error);
                alert('计算出错，请检查输入信息后重试。');
                hideLoading();
                showForm();
            }
        }, 3000); // 3 seconds loading animation
    });
    
    // Restart button handler
    restartBtn.addEventListener('click', function() {
        hideResults();
        showForm();
        divinationForm.reset();
    });
    
    // UI State Functions
    function showForm() {
        formSection.classList.remove('hidden');
        formSection.classList.add('fade-in');
    }
    
    function hideForm() {
        formSection.classList.add('hidden');
    }
    
    function showLoading() {
        hideForm();
        loadingSection.classList.remove('hidden');
        loadingSection.classList.add('fade-in');
    }
    
    function hideLoading() {
        loadingSection.classList.add('hidden');
    }
    
    function showResults() {
        resultSection.classList.remove('hidden');
        resultSection.classList.add('slide-up');
        // Scroll to top of results
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    function hideResults() {
        resultSection.classList.add('hidden');
    }
    
    // Display Results
    function displayResults(result) {
        // Display hexagram overview
        displayHexagramOverview(result);
        
        // Display five elements analysis
        displayFiveElements(result);
        
        // Display fortune details
        displayFortuneDetails(result);
        
        // Display advice
        displayAdvice(result);
    }
    
    // Display Hexagram Overview
    function displayHexagramOverview(result) {
        // Primary hexagram
        renderHexagramLines('primary-hexagram', result.primary.lines, result.movingLine);
        document.getElementById('primary-name').textContent = result.primary.text.fullName;
        document.getElementById('primary-desc').textContent = result.primary.text.nature;
        
        // Mutual hexagram
        renderHexagramLines('mutual-hexagram', result.mutual.lines, 0);
        document.getElementById('mutual-name').textContent = result.mutual.text.fullName;
        document.getElementById('mutual-desc').textContent = result.mutual.text.nature;
        
        // Changed hexagram
        renderHexagramLines('changed-hexagram', result.changed.lines, 0);
        document.getElementById('changed-name').textContent = result.changed.text.fullName;
        document.getElementById('changed-desc').textContent = result.changed.text.nature;
        
        // Moving line info
        document.getElementById('moving-line-num').textContent = result.movingLine;
        document.getElementById('moving-line-text').textContent = result.movingLineText;
    }
    
    // Render hexagram lines
    function renderHexagramLines(containerId, lines, movingLine) {
        const container = document.getElementById(containerId);
        const linesContainer = container.querySelector('.hexagram-lines');
        linesContainer.innerHTML = '';
        
        // Render from top to bottom (reverse order)
        for (let i = 5; i >= 0; i--) {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'hexagram-line';
            
            if (lines[i] === 1) {
                // Yang line (solid)
                const segment = document.createElement('div');
                segment.className = 'line-segment';
                if (movingLine === i + 1) {
                    segment.classList.add('line-moving');
                }
                lineDiv.appendChild(segment);
            } else {
                // Yin line (broken)
                const segment1 = document.createElement('div');
                segment1.className = 'line-segment line-broken';
                const segment2 = document.createElement('div');
                segment2.className = 'line-segment line-broken';
                if (movingLine === i + 1) {
                    segment1.classList.add('line-moving');
                    segment2.classList.add('line-moving');
                }
                lineDiv.appendChild(segment1);
                lineDiv.appendChild(segment2);
            }
            
            linesContainer.appendChild(lineDiv);
        }
    }
    
    // Display Five Elements Analysis
    function displayFiveElements(result) {
        const bodyElement = result.bodyUse.body.element;
        const useElement = result.bodyUse.use.element;
        
        // Body element
        document.getElementById('body-element').className = 'element-symbol element-' + bodyElement;
        document.getElementById('body-element').textContent = FIVE_ELEMENTS_INFO[bodyElement].name;
        document.getElementById('body-element-name').textContent = result.bodyUse.name + '卦';
        
        // Use element
        document.getElementById('use-element').className = 'element-symbol element-' + useElement;
        document.getElementById('use-element').textContent = FIVE_ELEMENTS_INFO[useElement].name;
        document.getElementById('use-element-name').textContent = result.bodyUse.name + '卦';
        
        // Element relation
        const relationContainer = document.getElementById('element-relation');
        const relationSymbol = relationContainer.querySelector('.relation-symbol');
        const relationText = relationContainer.querySelector('.relation-text');
        
        // Set relation symbol based on type
        const relationType = result.elementRelation.type;
        if (relationType === 'generate' || relationType === 'generated') {
            relationSymbol.textContent = '→';
        } else if (relationType === 'overcome' || relationType === 'overcomed') {
            relationSymbol.textContent = '⚡';
        } else {
            relationSymbol.textContent = '≈';
        }
        relationText.textContent = result.elementRelation.description;
        
        // Fortune badge
        const fortuneBadge = document.getElementById('fortune-badge');
        const fortuneText = fortuneBadge.querySelector('.fortune-text');
        fortuneText.textContent = result.elementRelation.fortune;
        
        // Set badge class based on fortune
        fortuneBadge.className = 'fortune-badge';
        if (result.elementRelation.fortune.includes('吉')) {
            fortuneBadge.classList.add('fortune-good');
        } else if (result.elementRelation.fortune === '凶') {
            fortuneBadge.classList.add('fortune-bad');
        } else {
            fortuneBadge.classList.add('fortune-neutral');
        }
        
        // Fortune explanation
        document.getElementById('fortune-explanation').textContent = result.elementRelation.description;
    }
    
    // Display Fortune Details
    function displayFortuneDetails(result) {
        // Get hexagram text from primary hexagram
        const hexagramText = result.primary.text;
        
        // Personality
        document.getElementById('personality-text').textContent = hexagramText.personality;
        
        // Career
        document.getElementById('career-text').textContent = hexagramText.career;
        
        // Love
        document.getElementById('love-text').textContent = hexagramText.love;
        
        // Health
        document.getElementById('health-text').textContent = hexagramText.health;
    }
    
    // Display Advice
    function displayAdvice(result) {
        const adviceList = document.getElementById('advice-list');
        adviceList.innerHTML = '';
        
        const adviceItems = result.primary.text.advice;
        
        adviceItems.forEach(function(advice, index) {
            const adviceItem = document.createElement('div');
            adviceItem.className = 'advice-item';
            adviceItem.style.animationDelay = (index * 0.1) + 's';
            
            const numberDiv = document.createElement('div');
            numberDiv.className = 'advice-number';
            numberDiv.textContent = index + 1;
            
            const textP = document.createElement('p');
            textP.className = 'advice-text';
            textP.textContent = advice;
            
            adviceItem.appendChild(numberDiv);
            adviceItem.appendChild(textP);
            adviceList.appendChild(adviceItem);
        });
    }
    
    // Set default date to today
    const today = new Date();
    const dateInput = document.getElementById('birthdate');
    dateInput.value = today.toISOString().split('T')[0];
});
