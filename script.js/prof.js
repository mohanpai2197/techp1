function addRow() {
    const container = document.getElementById('subject-list');
    const newRow = document.createElement('div');
    newRow.className = 'flex gap-4 items-center';
    newRow.innerHTML = `
        <input type="text" placeholder="Subject Name" class="flex-1 bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-sky-500 transition-all subject-name">
        <input type="number" placeholder="Grade" min="0" max="10" class="w-32 bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-sky-500 transition-all subject-grade">
    `;
    container.appendChild(newRow);
}

function analyzePerformance() {
    const names = document.querySelectorAll('.subject-name');
    const grades = document.querySelectorAll('.subject-grade');
    const suggestionList = document.getElementById('ai-suggestions');
    const resultCard = document.getElementById('result-card');
    
    let total = 0;
    let count = 0;
    let lags = [];

    suggestionList.innerHTML = ""; // Clear old suggestions

    grades.forEach((gradeInput, index) => {
        const val = parseFloat(gradeInput.value);
        const name = names[index].value || "Unnamed Subject";
        
        if (!isNaN(val)) {
            total += val;
            count++;
            // Lags logic: If grade is below 7.5
            if (val < 7.5) {
                lags.push({ name, grade: val });
            }
        }
    });

    if (count === 0) return alert("Please enter at least one grade.");

    const finalGPA = (total / count).toFixed(2);
    document.getElementById('gpa-display').innerText = finalGPA;
    resultCard.classList.remove('hidden');

    // AI Suggestion Engine
    if (lags.length === 0) {
        suggestionList.innerHTML = "<li>All systems optimal. Your current strategy is yielding high performance. Focus on advanced project implementation.</li>";
    } else {
        lags.forEach(item => {
            const advice = getAIAdvice(item.name, item.grade);
            const li = document.createElement('li');
            li.innerHTML = `<strong>${item.name}:</strong> ${advice}`;
            li.className = "border-l-2 border-sky-500 pl-4 py-1";
            suggestionList.appendChild(li);
        });
    }
}

function getAIAdvice(subject, score) {
    const s = subject.toLowerCase();
    
    // Pattern Matching for "AI" behavior
    if (s.includes('math') || s.includes('calc')) {
        return "Critical logic gap detected. Practice 3-dimensional integration and matrix transformations daily.";
    } else if (s.includes('code') || s.includes('program') || s.includes('python') || s.includes('c')) {
        return "Syntactic weakness identified. Move beyond theory—solve 3 LeetCode problems per week to improve logic flow.";
    } else if (s.includes('physics') || s.includes('mech')) {
        return "Conceptual visualization lag. Use simulations or YouTube visualizers to understand physical laws before solving numericals.";
    } else if (score < 5) {
        return "Priority 1 Alert. This subject requires fundamental re-evaluation. Consult peer mentors or professor office hours immediately.";
    } else {
        return "Inconsistent performance. Review the last 3 years of previous question papers to identify high-weightage topics.";
    }
}