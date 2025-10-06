const taskInput = document.getElementById('task');
const priceInput = document.getElementById('price');
const qtyInput = document.getElementById('qty');
const addBtn = document.getElementById('add');
const clearAllBtn = document.getElementById('clearAll');
const list = document.getElementById('list');
const totalEl = document.getElementById('total');

let works = JSON.parse(localStorage.getItem('works')) || [];

function render() {
    list.innerHTML = '';
    let total = 0;
    works.forEach((w, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${w.task}</td>
            <td>${w.price}</td>
            <td>${w.qty}</td>
            <td>${w.price * w.qty}</td>
            <td><button onclick="removeWork(${index})" class="delete">🗑️</button></td>
        `;
        list.appendChild(tr);
        total += w.price * w.qty;
    });
    totalEl.textContent = total;
    localStorage.setItem('works', JSON.stringify(works));
}

addBtn.addEventListener('click', () => {
    const task = taskInput.value.trim();
    const price = parseFloat(priceInput.value);
    const qty = parseInt(qtyInput.value);

    if (task && price && qty) {
        works.push({ task, price, qty });
        taskInput.value = '';
        priceInput.value = '';
        qtyInput.value = '';
        render();
    }
});

clearAllBtn.addEventListener('click', () => {
    if (confirm('هل أنت متأكد من حذف كل الأعمال؟')) {
        works = [];
        render();
    }
});

function removeWork(index) {
    works.splice(index, 1);
    render();
}

render();
