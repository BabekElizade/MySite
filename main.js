// About linkinə klikləyəndə alert göstərmək
const aboutLink = document.querySelector('.nav-link[href="#"]');
aboutLink.addEventListener('click', function(e){
    e.preventDefault(); // link reload etməsin
    alert("This website is a demo project for learning purposes!");
});

// Navbar scroll zamanı dəyişir
const navbar = document.getElementById('nav-bar');
window.addEventListener('scroll', function(){
    if(window.scrollY > 50){
        navbar.style.backgroundColor = "rgba(255,255,255,0.9)";
        navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    } else {
        navbar.style.backgroundColor = "#ffffffcc";
        navbar.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
    }
});

// Console log: klik izləmə
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function(){
        console.log(`Link clicked: ${this.textContent.trim()}`);
    });
});

// File List elementlərinin stillənməsi
const style = document.createElement('style');
style.innerHTML = `
    #file-list {
        margin-top: 20px;
    }
    .file-item {
        padding: 10px;
        border: 1px solid #ddd;
        border-radius:15px;
        margin-bottom: 10px;
        background-color: #f9f9f9;
        transition: background-color 0.3s;
    }   
    .file-item:hover {
        background-color: #e0e0e0;
    }
`;
document.head.appendChild(style);   

const addFileButton = document.getElementById('add-file-button');
const fileInput = document.getElementById('file-input');
const fileList = document.getElementById('file-list');

// localStorage-dan faylları yüklə
let storedFiles = JSON.parse(localStorage.getItem('myFiles') || '[]');

// Siyahını ekrana çıxart
function renderFiles() {
    fileList.innerHTML = '';
    storedFiles.forEach((file, index) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <i class="fa-solid fa-file"></i>
            <a href="${file.url}" target="_blank">${file.name}</a> (${Math.round(file.size/1024)} KB)
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        fileList.appendChild(fileItem);
    });

    // Silmə düyməsi funksiyası
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.target.dataset.index;
            storedFiles.splice(idx, 1);
            localStorage.setItem('myFiles', JSON.stringify(storedFiles));
            renderFiles();
        });
    });
}

// Fayl seçildikdə əlavə et
if(addFileButton && fileInput){
    addFileButton.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', () => {
        const files = Array.from(fileInput.files);
        files.forEach(file => {
            const fileURL = URL.createObjectURL(file);
            storedFiles.push({
                name: file.name,
                size: file.size,
                url: fileURL
            });
        });
        localStorage.setItem('myFiles', JSON.stringify(storedFiles));
        renderFiles();
    });
}

// İlk render
renderFiles();


// Delete Button Style
const deleteStyle = document.createElement('style');
deleteStyle.innerHTML = `
    .delete-btn {
        margin-left: 10px;
        padding: 5px 10px;
        background-color: #e74c3c;
        color: white;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        transition: background-color 0.3s;
    }
    .delete-btn:hover {
        background-color: #c0392b;
    }
`;
document.head.appendChild(deleteStyle);

