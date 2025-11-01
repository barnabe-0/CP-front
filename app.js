document.addEventListener('DOMContentLoaded', function () {
    const booksEndpoint = 'https://raw.githubusercontent.com/prof-lucassilva/api-books/main/livros.json';
    const bookList = document.getElementById('book-list');
    const casaDoCodigoUrl = 'https://www.casadocodigo.com.br/collections/livros-de-front-end';
  
    fetch(booksEndpoint)
      .then(response => response.json())
      .then(books => {
        books.forEach(book => {
          const bookElement = document.createElement('div');
          bookElement.classList.add('book', `book-${book.id}`);
          
          bookElement.innerHTML = `
            <div class="bg-white rounded-lg shadow-md hover:shadow-xl p-6 transition-all duration-300 hover:-translate-y-2">
              <img 
                src="${book.imagem}" 
                alt="${book.titulo}" 
                class="w-full h-64 object-cover rounded-lg mb-4"
              >
              <h3 class="text-xl font-bold mb-3 text-gray-800">${book.titulo}</h3>
              <p class="text-gray-600 mb-4 text-sm">${book.resumo}</p>
              <a 
                href="${casaDoCodigoUrl}" 
                target="_blank"
                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 inline-block transition-colors duration-300"
              >
                Ver mais
              </a>
            </div>
          `;
          
          bookList.appendChild(bookElement);
        });
      })
      .catch(error => {
        console.error('Erro ao carregar os livros:', error);
        bookList.innerHTML = '<p class="text-red-600 text-center">Erro ao carregar os livros.</p>';
      });
  });  