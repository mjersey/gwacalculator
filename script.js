function showModal(message) {
    document.getElementById('modal-message').innerText = message;
    const modal = document.getElementById('custom-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('custom-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openUserGuide() {
    const modal = document.getElementById('user-guide-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeUserGuide() {
    const modal = document.getElementById('user-guide-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function updateDate() {
    const now = new Date();
    document.getElementById('current-date').innerText = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', '.');
}
updateDate();
setInterval(updateDate, 60000);

function validateGradeInput(input) {
    const type = document.getElementById('grade-type').value;
    let val = parseFloat(input.value);
    
    if (isNaN(val)) {
        return; 
    }

    if (type === 'percentage') {
        if (val > 100) input.value = 100;
    } else if (type === 'numeric') {
        if (val > 5.0) input.value = 5.0;
    }
    
    if (val < 0) input.value = 0;
}

function validateUnitsInput(input) {
    if (input.value.length > 2) {
        input.value = input.value.slice(0, 2);
    }
    
    let val = parseFloat(input.value);
    if (val < 0) input.value = Math.abs(val);
}

function validateWeightInput(input) {
    if (input.value.length > 3) {
        input.value = input.value.slice(0, 3);
    }
    
    let val = parseFloat(input.value);
    
    if (isNaN(val)) return;

    if (val > 100) input.value = 100;
    if (val < 0) input.value = 0;
}

function updateInputType() {
    const type = document.getElementById('grade-type').value;
    const gradingSystemContainer = document.getElementById('grading-system-container');

    if (type === 'numeric') {
        gradingSystemContainer.classList.remove('hidden');
        gradingSystemContainer.classList.add('flex');
    } else {
        gradingSystemContainer.classList.add('hidden');
        gradingSystemContainer.classList.remove('flex');
    }

    updateSystemUI();
}

function updateSimInputType() {
    const type = document.getElementById('sim-grade-type').value;
    const container = document.getElementById('sim-grading-system-container');

    if (type === 'numeric') {
        container.classList.remove('hidden');
        container.classList.add('flex');
    } else {
        container.classList.add('hidden');
        container.classList.remove('flex');
    }
    updateSimTargets();
}

function updateRequiredGWA() {
    const target = document.getElementById('honor-target').value;
    document.getElementById('required-gwa').value = target;
}

window.switchTab = function(tab) {
    const calcView = document.getElementById('view-calculator');
    const simView = document.getElementById('view-simulator');
    const breakView = document.getElementById('view-breakdown');
    const tabGwa = document.getElementById('tab-gwa');
    const tabSim = document.getElementById('tab-simulator');
    const tabBreak = document.getElementById('tab-breakdown');
    const resultDisplay = document.getElementById('result-display');

    [tabGwa, tabSim, tabBreak].forEach(t => {
        t.classList.remove('tab-active');
        t.classList.add('tab-inactive');
        t.style.cursor = 'pointer';
    });

    [calcView, simView, breakView].forEach(v => v.classList.add('hidden'));

    if(resultDisplay) resultDisplay.classList.add('hidden');

    if (tab === 'gwa') {
        calcView.classList.remove('hidden');
        tabGwa.classList.add('tab-active');
        tabGwa.classList.remove('tab-inactive');
        tabGwa.style.cursor = 'default';
        calcView.classList.remove('fade-in-section');
        void calcView.offsetWidth;
        calcView.classList.add('fade-in-section');
    } else if (tab === 'simulator') {
        simView.classList.remove('hidden');
        tabSim.classList.add('tab-active');
        tabSim.classList.remove('tab-inactive');
        tabSim.style.cursor = 'default';
        simView.classList.remove('fade-in-section');
        void simView.offsetWidth;
        simView.classList.add('fade-in-section');
    } else if (tab === 'breakdown') {
        breakView.classList.remove('hidden');
        tabBreak.classList.add('tab-active');
        tabBreak.classList.remove('tab-inactive');
        tabBreak.style.cursor = 'default';
        breakView.classList.remove('fade-in-section');
        void breakView.offsetWidth;
        breakView.classList.add('fade-in-section');
    }
};

function addRow(type) {
    let container;
    let row = document.createElement('div');
    
    let placeholder = '1.0';
    if (type === 'simulator') {
            const radio = document.querySelector('input[name="sim_grading_system"]:checked');
            const key = radio ? radio.value : 'low-is-high';
            placeholder = SYSTEM_CONFIG[key].placeholder;
    } else {
            const radio = document.querySelector('input[name="grading_system"]:checked');
            const key = radio ? radio.value : 'low-is-high';
            placeholder = SYSTEM_CONFIG[key].placeholder;
    }

    if (type === 'simulator') {
        container = document.getElementById('sim-rows');
        row.className = 'grid grid-cols-12 gap-4 items-center sim-row';
        row.innerHTML = `
            <div class="col-span-6"><input type="text" placeholder="New Course" class="input-field text-sm"></div>
            <div class="col-span-4"><input type="number" placeholder="${placeholder}" class="input-field text-center text-sm sim-grade-input" step="0.25" onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode == 46" oninput="validateGradeInput(this)"></div>
            <div class="col-span-2 flex justify-center"><button onclick="deleteRow(this)" class="btn-delete shadow-sm"><i class="fas fa-trash-alt text-xs"></i></button></div>
        `;
    } else if (type === 'breakdown') {
        container = document.getElementById('bd-rows');
        row.className = 'grid grid-cols-12 gap-2 items-center bd-row';
        row.innerHTML = `
            <div class="col-span-4"><input type="text" placeholder="Category" class="input-field text-sm"></div>
            <div class="col-span-3"><input type="number" placeholder="0" class="input-field text-center bd-weight text-sm" oninput="validateWeightInput(this)"></div>
            <div class="col-span-3"><input type="number" placeholder="0" class="input-field text-center bd-grade text-sm" oninput="validateWeightInput(this)"></div>
            <div class="col-span-2 flex justify-center"><button onclick="deleteRow(this)" class="btn-delete shadow-sm"><i class="fas fa-trash-alt text-xs"></i></button></div>
        `;
    } else {
        container = document.getElementById('calc-rows');
        const count = container.children.length + 1;
        row.className = 'grid grid-cols-12 gap-4 items-center course-row';
        row.innerHTML = `
            <div class="col-span-4"><input type="text" placeholder="Course ${count}" class="input-field text-sm"></div>
            <div class="col-span-3"><input type="number" placeholder="3.0" class="input-field text-center units-input text-sm" min="0" onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode == 46" oninput="validateUnitsInput(this)"></div>
            <div class="col-span-3"><input type="number" placeholder="${placeholder}" class="input-field text-center grade-input text-sm" min="0" onkeypress="return (event.charCode >= 48 && event.charCode <= 57) || event.charCode == 46" oninput="validateGradeInput(this)"></div>
            <div class="col-span-2 flex justify-center"><button onclick="deleteRow(this)" class="btn-delete shadow-sm"><i class="fas fa-trash-alt text-xs"></i></button></div>
        `;
    }
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
}

function deleteRow(btn) {
    const row = btn.closest('div[class*="grid"]');
    const container = row.parentElement;
    if(container.children.length > 1) {
        row.remove();
    } else {
        row.querySelectorAll('input').forEach(i => i.value = '');
    }
}

const SYSTEM_CONFIG = {
    'low-is-high': {
        name: '1.0 Scale',
        maxGrade: 5.0,
        placeholder: '1.0',
        targets: [
            { label: "Dean's Lister", value: 1.75 },
            { label: "President's Lister", value: 1.20 },
            { label: "Cum Laude", value: 1.75 },
            { label: "Magna Cum Laude", value: 1.45 },
            { label: "Summa Cum Laude", value: 1.20 }
        ]
    },
    'high-is-high': {
        name: '4.0 Scale',
        maxGrade: 4.0,
        placeholder: '4.0',
        targets: [
            { label: "Dean's Lister", value: 3.0 },
            { label: "President's Lister", value: 3.8 },
            { label: "Cum Laude", value: 3.4 },
            { label: "Magna Cum Laude", value: 3.6 },
            { label: "Summa Cum Laude", value: 3.8 }
        ]
    }
};

function getActiveSystem(name = 'grading_system') {
    const radio = document.querySelector(`input[name="${name}"]:checked`);
    return radio ? radio.value : 'low-is-high';
}

function updateSystemUI() {
    const sysKey = getActiveSystem('grading_system');
    const config = SYSTEM_CONFIG[sysKey];
    const type = document.getElementById('grade-type').value;

    if (type !== 'letter' && type !== 'percentage') {
        document.querySelectorAll('.grade-input').forEach(input => {
            input.placeholder = config.placeholder;
        });
    }
}

function updateSimTargets() {
    const sysKey = getActiveSystem('sim_grading_system');
    const config = SYSTEM_CONFIG[sysKey];

    document.querySelectorAll('.sim-grade-input').forEach(input => {
        input.placeholder = config.placeholder;
    });

    const select = document.getElementById('honor-target');
    if(select) {
        select.innerHTML = ''; 
        config.targets.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t.value;
            opt.innerText = t.label; 
            select.appendChild(opt);
        });
    }
    updateRequiredGWA();
}

document.addEventListener('DOMContentLoaded', () => {
    updateSystemUI();
    updateSimTargets();
});

function calculateGWA() {
    const rows = document.querySelectorAll('.course-row');
    const sysKey = getActiveSystem('grading_system');
    
    let totalUnits = 0, totalWeightedGrades = 0;
    
    rows.forEach(row => {
        const units = parseFloat(row.querySelector('.units-input').value);
        const grade = parseFloat(row.querySelector('.grade-input').value);
        if (!isNaN(units) && !isNaN(grade)) {
            totalUnits += units;
            totalWeightedGrades += (units * grade);
        }
    });

    if (totalUnits === 0) { showModal("Please enter valid units and grades!"); return; }
    
    const gwa = totalWeightedGrades / totalUnits;
    document.getElementById('result-display').classList.remove('hidden');
    document.getElementById('res-label').innerText = sysKey === 'low-is-high' ? "Your GWA" : "Your GPA";
    document.getElementById('gwa-value').innerText = gwa.toFixed(2);
    
    const message = document.getElementById('gwa-message');
    const gradeType = document.getElementById('grade-type').value;
    let isPassing = false;

    if (gradeType === 'percentage') {
        isPassing = (gwa >= 75); 
        if(isPassing) message.innerText = "Top Student! Slay! ✨";
        else message.innerText = "Bawi tayo! ✊";
    } else if (gradeType === 'letter') {
            message.innerText = "Grade Calculated! ✨";
            isPassing = true;
    } else {
        if (sysKey === 'low-is-high') {
            isPassing = (gwa <= 3.0);
            if (isPassing) {
                 message.innerText = "Great job! Keep it up! ✨ Ipagpatuloy mo lang 'yan!";
            } else {
                 message.innerText = "It's okay, bawi tayo next sem! 💪 Kaya mo 'yan!";
            }
        } else {
            isPassing = (gwa >= 1.0);
            if (isPassing) {
                 message.innerText = "Great job! Keep it up! ✨ Ipagpatuloy mo lang 'yan!";
            } else {
                 message.innerText = "It's okay, bawi tayo next sem! 💪 Kaya mo 'yan!";
            }
        }
    }
    
    if (isPassing) {
        message.className = "text-sm mt-0 text-green-400";
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } else {
        message.className = "text-sm mt-0 text-white";
    }
}

function calculateSimulation() {
    const rows = document.querySelectorAll('.sim-row');
    let totalGrades = 0;
    let count = 0;

    rows.forEach(row => {
        const gradeInput = row.querySelector('.sim-grade-input');
        const grade = parseFloat(gradeInput.value);
        
        if (!isNaN(grade)) {
            totalGrades += grade;
            count++;
        }
    });

    if (count === 0) { showModal("Please enter at least one grade!"); return; }

    const average = totalGrades / count;
    const targetGWA = parseFloat(document.getElementById('required-gwa').value);
    
    const resultDisplay = document.getElementById('result-display');
    resultDisplay.classList.remove('hidden');
    
    document.getElementById('res-label').innerText = "Simulated GWA";
    document.getElementById('gwa-value').innerText = average.toFixed(2);
    
    const message = document.getElementById('gwa-message');
    
    const gradingSystemRadio = document.querySelector('input[name="sim_grading_system"]:checked');
    const gradingSystem = gradingSystemRadio ? gradingSystemRadio.value : 'low-is-high';
    
    let diff = 0;
    let achieved = false;

    if (gradingSystem === 'low-is-high') {
        if (average <= targetGWA) {
            achieved = true;
            diff = targetGWA - average;
        } else {
            achieved = false;
            diff = average - targetGWA;
        }
    } else {
        if (average >= targetGWA) {
            achieved = true;
            diff = average - targetGWA;
        } else {
            achieved = false;
            diff = targetGWA - average;
        }
    }

    if (achieved) {
        message.innerText = `Target reached! You are ahead by ${diff.toFixed(2)} points. ✨`;
        message.className = "text-sm mt-0 text-green-400";
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } else {
        message.innerText = `You need ${diff.toFixed(2)} points to reach your target standing. Fighting! 💪`;
        message.className = "text-sm mt-0 text-red-400";
    }
}

function calculateBreakdown() {
    const rows = document.querySelectorAll('.bd-row');
    let totalPercentage = 0;
    let totalWeight = 0;

    rows.forEach(row => {
        const weight = parseFloat(row.querySelector('.bd-weight').value);
        const grade = parseFloat(row.querySelector('.bd-grade').value);
        
        if (!isNaN(weight) && !isNaN(grade)) {
            totalWeight += weight;
            totalPercentage += (grade * (weight / 100));
        }
    });

    if (totalWeight !== 100) {
        showModal(`Warning: Total weight is ${totalWeight}%. It should be 100% for accurate results.`);
    }

    document.getElementById('result-display').classList.remove('hidden');
    document.getElementById('res-label').innerText = "Total Percentage";
    document.getElementById('gwa-value').innerText = totalPercentage.toFixed(2) + "%";
    
    const sysKey = getActiveSystem('grading_system'); 
    const passingRate = parseInt(document.getElementById('bd-passing').value);
    let isPassing = false;

    if (sysKey === 'low-is-high') {
        if (totalPercentage < passingRate) {
            isPassing = false;
        } else {
            isPassing = true;
        }
    } else {
        if (totalPercentage < passingRate) {
            isPassing = false;
        } else {
            isPassing = true;
        }
    }

    const message = document.getElementById('gwa-message');
    if (isPassing) {
        message.innerText = "Passed! Good job!"; 
        message.className = "text-sm mt-0 text-green-400";
        confetti({ particleCount: 100, spread: 60, origin: { y: 0.7 } });
    } else {
        message.innerText = "Below passing rate.";
        message.className = "text-sm mt-0 text-white";
    }
}