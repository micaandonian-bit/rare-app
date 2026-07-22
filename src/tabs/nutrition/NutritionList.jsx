import { ImageSlot } from '../../components/ImageSlot';
import { Tag } from '../../components/Chip';
import { RoundIconButton } from '../../components/ScreenHeader';
import { SearchIcon, FilterIcon, StarIcon, CheckIcon, PlusIcon } from '../../components/icons';
import { NUTRITION_CATEGORY_TILES } from '../../data/recipes';

function CategoryTile({ label, saved }) {
  return (
    <div
      style={{
        flex: 'none',
        width: 150,
        height: 168,
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 8px 22px rgba(70,55,42,.12)',
        cursor: 'pointer',
      }}
    >
      <ImageSlot radius={20} />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: '40px 16px 16px',
          background: 'linear-gradient(transparent,rgba(30,25,20,.78))',
          color: '#fff',
          fontWeight: 600,
          fontSize: 18,
          pointerEvents: 'none',
        }}
      >
        {label}
      </div>
      {saved && (
        <div
          style={{
            position: 'absolute',
            top: 11,
            right: 11,
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: 'rgba(30,25,20,.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          <CheckIcon size={15} />
        </div>
      )}
    </div>
  );
}

export function NutritionList({ recipes, favs, onToggleFav, onOpenRecipe, onOpenFilters, filtersCount, onCreate }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', margin: '12px 0 22px' }}>
        <div>
          <div style={{ fontFamily: 'Playfair Display,serif', fontWeight: 700, color: '#c06842', fontSize: 19 }}>RARE</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontWeight: 500, fontSize: 42, color: '#2c2926', margin: 0, lineHeight: 1 }}>
            Nutrición
          </h1>
        </div>
        <RoundIconButton title="Crear receta" variant="accent" onClick={onCreate}>
          <PlusIcon size={21} />
        </RoundIconButton>
      </div>

      <div className="scr" style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -22px 20px', padding: '0 22px 4px' }}>
        {NUTRITION_CATEGORY_TILES.map((t) => (
          <CategoryTile key={t.id} label={t.label} saved={t.saved} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: 11, marginBottom: 20 }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: '#fff',
            borderRadius: 999,
            padding: '14px 18px',
            boxShadow: '0 5px 18px rgba(70,55,42,.06)',
          }}
        >
          <span style={{ color: '#b3a89e', display: 'flex' }}>
            <SearchIcon size={18} />
          </span>
          <input
            placeholder="Buscar recetas"
            style={{ border: 'none', background: 'none', outline: 'none', flex: 1, fontSize: 14, color: '#2c2926', minWidth: 0 }}
          />
        </div>
        <button
          onClick={onOpenFilters}
          style={{
            position: 'relative',
            width: 52,
            height: 52,
            flex: 'none',
            borderRadius: '50%',
            background: '#fff',
            border: 'none',
            color: '#c06842',
            boxShadow: '0 5px 18px rgba(70,55,42,.06)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FilterIcon size={19} />
          {filtersCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                minWidth: 17,
                height: 17,
                padding: '0 4px',
                borderRadius: 999,
                background: '#c06842',
                color: '#fff',
                fontSize: 10,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {filtersCount}
            </span>
          )}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {recipes.map((r) => {
          const fav = !!favs[r.id];
          return (
            <div
              key={r.id}
              onClick={() => onOpenRecipe(r.id)}
              style={{
                background: '#fff',
                borderRadius: 18,
                boxShadow: '0 6px 22px rgba(70,55,42,.07)',
                display: 'flex',
                gap: 14,
                padding: 14,
                cursor: 'pointer',
              }}
            >
              <div style={{ width: 84, height: 84, flex: 'none', borderRadius: 14, overflow: 'hidden' }}>
                <ImageSlot radius={14} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ flex: 1, fontSize: 16, fontWeight: 600, color: '#2c2926', lineHeight: 1.2 }}>{r.title}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFav(r.id);
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c06842', padding: 2, display: 'flex', flex: 'none' }}
                  >
                    <StarIcon size={20} filled={fav} />
                  </button>
                </div>
                <div style={{ fontSize: 11, color: '#a1948a', fontVariantNumeric: 'tabular-nums' }}>
                  {`CAL: ${r.cal} • P: ${r.p}g • C: ${r.c}g • F: ${r.f}g • FB: ${r.fb}g`}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                  {r.tags.map((t) => (
                    <Tag key={t} fontSize={11} padding="5px 12px">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
