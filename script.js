const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');

hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// script for the modal window
document.querySelectorAll('.btn[data-modal]').forEach(button => {
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('show');
    });
});

document.querySelectorAll('.close[data-modal]').forEach(span => {
    span.addEventListener('click', () => {
        const modalId = span.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('show');
    });
});

window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Script for viewing the notes in a pdf viewer
const pdfModal = document.getElementById('pdfModal');
const pdfViewer = document.getElementById('pdfViewer');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.btn[data-pdf]').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const pdfFile = button.getAttribute('data-pdf');
    pdfViewer.src = pdfFile;
    pdfModal.classList.add('show');
  });
});

closeBtn.addEventListener('click', () => {
  pdfModal.classList.remove('show');
  pdfViewer.src = ""; // Clear PDF when closing
});

window.addEventListener('click', (event) => {
  if (event.target === pdfModal) {
    pdfModal.classList.remove('show');
    pdfViewer.src = "";
  }
});

// Javascript for loading the past papers modal
const pastPapersModal = document.getElementById('pastPapersModal');
const pastPapersGrid = document.getElementById('pastPapersGrid');
const closeBtns = document.querySelectorAll('.close');

// data for past papers
const pastPapers = [
  { title: 'English Paper 1', pdf: 'pdf/papers/english_p1_2024.pdf', thumbnail: 'thumbs/english.png' },
  { title: 'English Paper 2', pdf: 'pdf/papers/english_p2_2024.pdf', thumbnail: 'thumbs/english.png' },
  { title: 'Mathematics Paper 1', pdf: 'pdf/papers/maths_p1_2022.pdf', thumbnail: 'thumbs/math.png' },
  { title: 'Mathematics Paper 2', pdf: 'pdf/papers/maths_p2_2024.pdf', thumbnail: 'thumbs/math.png' },
  { title: 'Science Paper 1', pdf: 'pdf/papers/science_p1_2024.pdf', thumbnail: 'thumbs/science.png' },
  { title: 'Science Paper 2', pdf: 'pdf/papers/science_p2_2024.pdf', thumbnail: 'thumbs/science.png' },
  { title: 'Biology Paper 1', pdf: 'pdf/papers/biology_p1_2024.pdf', thumbnail: 'thumbs/biology.png' },
  { title: 'Biology Paper 2', pdf: 'pdf/papers/biology_p2_2023.pdf', thumbnail: 'thumbs/biology.png' },
  { title: 'Geography Paper 1', pdf: 'pdf/papers/geography_p1_2024.pdf', thumbnail: 'thumbs/geograhpy.png' },
  { title: 'Geography Paper 2', pdf: 'pdf/papers/geography_p2_2024.pdf', thumbnail: 'thumbs/geography.png' },
  { title: 'History Paper 1', pdf: 'pdf/papers/history_p1_2024.pdf', thumbnail: 'thumbs/history.png' },
  { title: 'History Paper 2', pdf: 'pdf/papers/history_p2_2024.pdf', thumbnail: 'thumbs/history.png' },
  { title: 'Principles of Accounts Paper 1', pdf: 'pdf/papers/accounts_p1_2024.pdf', thumbnail: 'thumbs/accounts.png' },
  { title: 'Principles of Accounts Paper 2', pdf: 'pdf/papers/accounts_p2.pdf', thumbnail: 'thumbs/accounts.png' },
  { title: 'Commerce', pdf: 'pdf/papers/commerce_2020.pdf', thumbnail: 'thumbs/commerce.png' },
  { title: 'Commerce (2024)', pdf: 'pdf/papers/commerce_2024.pdf', thumbnail: 'thumbs/commerce.png' },
  { title: 'Civic Education Paper 1', pdf: 'pdf/papers/civic_p1_2020.pdf', thumbnail: 'thumbs/civic.png' },
  { title: 'Civic Education Paper 1 (2024)', pdf: 'pdf/papers/civic_p1_2021.pdf', thumbnail: 'thumbs/civic.png' },


  // Add more as needed
];

// Open the modal and populate grid
function openPastPapersModal() {
  pastPapersGrid.innerHTML = ''; // Clear old items first

  pastPapers.forEach(paper => {
    const item = document.createElement('div');
    item.className = 'grid-item';
    item.innerHTML = `
      <img src="${paper.thumbnail}" alt="${paper.title}">
      <h3>${paper.title}</h3>
      <div class="btn-group">
        <a href="${paper.pdf}" target="_blank" class="btn">View</a>
        <a href="${paper.pdf}" download class="btn">Download</a>
      </div>
    `;
    pastPapersGrid.appendChild(item);
  });

  pastPapersModal.classList.add('show');
}

// Close modal
closeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    pastPapersModal.classList.remove('show');
  });
});

// Close when clicking outside modal
window.addEventListener('click', (e) => {
  if (e.target === pastPapersModal) {
    pastPapersModal.classList.remove('show');
  }
});

// Event listener to trigger the past papers modal window
document.querySelectorAll('.btn-view-past-papers').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      openPastPapersModal();
    });
  });



