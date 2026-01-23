import View from './View.js';
const icons = new URL('../../img/icons.svg', import.meta.url).href;

class PaginationView extends View {
    _parentElement = document.querySelector('.pagination')

    _generateMarkup() {
        const curPage = this._data.page;
        const numPages = Math.ceil(
            this._data.results.length / this._data.resultsPerPage
        );
    
        if (curPage === 1 && numPages > 1) {
        return `
         <button data-goto="${curPage + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${curPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>
        `;
        }
    }
}