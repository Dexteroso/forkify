import * as model from './model.js';
import recipeView from './views/RecipeView.js';
import searchView from './views/searchViews.js';
import resultsView from './views/ResultView.js';
import paginationView from './views/paginationView.js';
import icons from 'url:../img/icons.svg';

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

async function controlRecipes() {
  try {

    const id = window.location.hash.slice(1);
    if (!id) return;

    recipeView.renderSpinner();

    // Load recipe into the model
    await model.loadRecipe(id);
    recipeView.render(model.state.recipe);

  } catch (err) {
    recipeView.renderError();
  }

}

// Esto no viene en el PDF del proyecto
// Inicia
const controlPagination = function (goToPage) {
  // 1) Render NEW results
  resultsView.render(model.getSearchResultsPage(goToPage));

  // 2) Render NEW pagination buttons
  paginationView.render(model.state.search);
};
// Termina  

const init = function () {

  // Fix para íconos estáticos que vienen en index.html (Netlify/production)
  const spriteUrl = icons.startsWith('http') ? icons : new URL(icons, window.location.origin).href;

  document
    .querySelectorAll('use[href], use[xlink\\:href]')
    .forEach(el => {
      const raw = el.getAttribute('href') || el.getAttribute('xlink:href') || '';
      if (!raw.includes('#')) return;

      const fragment = raw.split('#')[1];
      if (!fragment) return;

      const value = `${spriteUrl}#${fragment}`;
      el.setAttribute('href', value);
      el.setAttribute('xlink:href', value);
    });
  //Termina aquí

  recipeView.addHandlerRender(controlRecipes);
  searchView.addHandlerSearch(controlSearchResults);

  // Esto no viene en el PDF del proyecto
  // Inicia
  paginationView.addHandlerClick(controlPagination);
  // Termina
  
};
// init();
// Ensure DOM exists before we try to rewrite <use href="..."> links
window.addEventListener('DOMContentLoaded', init);

async function controlSearchResults() {
  try {
    const query = searchView.getQuery();
    if (!query) return;

    resultsView.renderSpinner();

    await model.loadSearchResults(query);

    resultsView.render(model.getSearchResultsPage());
    paginationView.render(model.state.search);
    // console.log(model.state.search.results)
  } catch (err) {
    console.log(err);
  }
}
// showRecipe();

// https://forkify-api.herokuapp.com/v2

///////////////////////////////////////