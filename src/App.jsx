import { useState } from 'react';
import { useFitApp } from './state/useFitApp';
import { PhoneShell } from './components/PhoneShell';
import { TrainingList } from './tabs/training/TrainingList';
import { TrainingDetail } from './tabs/training/TrainingDetail';
import { CreateRoutineSheet } from './tabs/training/CreateRoutineSheet';
import { ProgressTab } from './tabs/progress/ProgressTab';
import { WeightsSheet } from './tabs/progress/WeightsSheet';
import { NutritionList } from './tabs/nutrition/NutritionList';
import { RecipeDetail } from './tabs/nutrition/RecipeDetail';
import { FiltersSheet } from './tabs/nutrition/FiltersSheet';
import { CreateRecipeSheet } from './tabs/nutrition/CreateRecipeSheet';

export default function App() {
  const app = useFitApp();
  const [createOpen, setCreateOpen] = useState(false);
  const [weightsOpen, setWeightsOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [recipeCreateOpen, setRecipeCreateOpen] = useState(false);

  const currentWorkout = app.workouts.find((w) => w.id === app.workoutId);
  const currentRecipe = app.recipes.find((r) => r.id === app.recipeId);

  let screen = null;
  if (app.tab === 'train') {
    screen = currentWorkout ? (
      <TrainingDetail
        workout={currentWorkout}
        cat={app.cat}
        onBack={() => app.setWorkoutId(null)}
        onDelete={() => app.deleteWorkout(currentWorkout.id)}
      />
    ) : (
      <TrainingList
        cat={app.cat}
        setCat={app.setCat}
        workouts={app.workouts}
        onOpenWorkout={app.setWorkoutId}
        onCreate={() => setCreateOpen(true)}
      />
    );
  } else if (app.tab === 'progress') {
    screen = <ProgressTab weights={app.weights} onOpenWeights={() => setWeightsOpen(true)} />;
  } else {
    screen = currentRecipe ? (
      <RecipeDetail
        recipe={currentRecipe}
        fav={!!app.favs[currentRecipe.id]}
        onToggleFav={() => app.toggleFav(currentRecipe.id)}
        onBack={() => app.setRecipeId(null)}
      />
    ) : (
      <NutritionList
        recipes={app.recipes}
        favs={app.favs}
        onToggleFav={app.toggleFav}
        onOpenRecipe={app.setRecipeId}
        onOpenFilters={() => setFiltersOpen(true)}
        filtersCount={app.filtersCount}
        onCreate={() => setRecipeCreateOpen(true)}
      />
    );
  }

  const overlays = (
    <>
      <CreateRoutineSheet open={createOpen} onClose={() => setCreateOpen(false)} defaultCat={app.cat} onSave={app.addRoutine} />
      <WeightsSheet open={weightsOpen} onClose={() => setWeightsOpen(false)} weights={app.weights} onSave={app.commitWeights} />
      <FiltersSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} filters={app.filters} onToggle={app.toggleFilter} onSave={() => {}} />
      <CreateRecipeSheet open={recipeCreateOpen} onClose={() => setRecipeCreateOpen(false)} onSave={app.addRecipe} />
    </>
  );

  const screenKey = `${app.tab}:${app.workoutId || ''}:${app.recipeId || ''}`;

  return (
    <PhoneShell tab={app.tab} setTab={app.setTab} screenKey={screenKey} overlays={overlays}>
      {screen}
    </PhoneShell>
  );
}
