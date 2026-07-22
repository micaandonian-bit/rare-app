import { useState } from 'react';
import { usePersistentState } from './usePersistentState';
import { BASE_WORKOUTS } from '../data/workouts';
import { RECIPES, DEFAULT_FAVS } from '../data/recipes';
import { CATEGORIES } from '../data/categories';

function parseLines(text) {
  return (text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

function parseExerciseLines(text) {
  return (text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const i = l.indexOf(',');
      return i >= 0 ? [l.slice(0, i).trim(), l.slice(i + 1).trim()] : [l, ''];
    });
}

export function useFitApp() {
  // navigation — resets on reload, same as opening the app fresh
  const [tab, setTab] = useState('train');
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [workoutId, setWorkoutId] = useState(null);
  const [recipeId, setRecipeId] = useState(null);

  // user data — survives a refresh
  const [favs, setFavs] = usePersistentState('favs', DEFAULT_FAVS);
  const [customWorkouts, setCustomWorkouts] = usePersistentState('customWorkouts', []);
  const [deletedIds, setDeletedIds] = usePersistentState('deletedIds', []);
  const [weights, setWeights] = usePersistentState('weights', []);
  const [filters, setFilters] = usePersistentState('filters', {});
  const [customRecipes, setCustomRecipes] = usePersistentState('customRecipes', []);

  const workouts = BASE_WORKOUTS.concat(customWorkouts).filter((w) => !deletedIds.includes(w.id));
  const recipes = customRecipes.concat(RECIPES);

  function toggleFav(id) {
    setFavs((s) => ({ ...s, [id]: !s[id] }));
  }

  function toggleFilter(key) {
    setFilters((s) => ({ ...s, [key]: !s[key] }));
  }
  const filtersCount = Object.keys(filters).filter((k) => filters[k]).length;

  function addRoutine(nf) {
    if (!nf.title.trim()) return false;
    const items = parseExerciseLines(nf.ex);
    const w = {
      id: 'c' + Date.now(),
      cat: nf.cat || cat,
      name: nf.title.trim(),
      dur: Number(nf.dur) || 0,
      tags: nf.muscles.length ? nf.muscles : ['Personal'],
      groups: [{ t: 'Rutina', items: items.length ? items : [['Agregá ejercicios', '']] }],
    };
    setCustomWorkouts((s) => [...s, w]);
    return true;
  }

  function addRecipe(rf) {
    if (!rf.title.trim()) return false;
    const num = (v) => Number(v) || 0;
    const r = {
      id: 'cr' + Date.now(),
      title: rf.title.trim(),
      cal: num(rf.cal),
      p: num(rf.p),
      c: num(rf.c),
      f: num(rf.f),
      fb: num(rf.fb),
      tags: rf.tags.length ? rf.tags : ['Propia'],
      slot: 'cr' + Date.now(),
      meal: rf.meal,
      ing: parseLines(rf.ing),
      prep: parseLines(rf.prep),
    };
    setCustomRecipes((s) => [r, ...s]);
    return true;
  }

  function deleteWorkout(id) {
    if (!id) return;
    setDeletedIds((s) => [...s, id]);
    setCustomWorkouts((s) => s.filter((w) => w.id !== id));
    setWorkoutId(null);
  }

  function commitWeights(draft) {
    const committed = weights;
    const list = draft
      .filter((r) => String(r.name).trim() && String(r.kg).trim())
      .map((d) => {
        const old = committed.find((c) => c.id === d.id);
        let prev = d.prev;
        if (old && Number(old.kg) !== Number(d.kg)) prev = Number(old.kg);
        return { id: d.id, name: String(d.name).trim(), kg: d.kg, prev };
      });
    setWeights(list);
  }

  return {
    tab,
    setTab,
    cat,
    setCat,
    workoutId,
    setWorkoutId,
    recipeId,
    setRecipeId,
    favs,
    toggleFav,
    workouts,
    recipes,
    addRoutine,
    addRecipe,
    deleteWorkout,
    weights,
    commitWeights,
    filters,
    toggleFilter,
    filtersCount,
  };
}
