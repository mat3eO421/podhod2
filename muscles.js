'use strict';

const MuscleMap=(()=>{
  const names=['Грудь','Спина','Плечи','Бицепс','Трицепс','Предплечья','Трапеции',
    'Пресс','Квадрицепсы','Задняя поверхность бедра','Ягодицы','Приводящие мышцы бедра','Икры'];
  const [chest,back,shoulders,biceps,triceps,arms,traps,abs,quads,hams,glutes,inner,calves]=names;
  // Only attach secondary groups to known movements, never infer them from user text.
  const helpers=new Map();
  function link(groups,ids){
    for(const id of ids.split(/\s+/))helpers.set(id,groups);
  }
  link([triceps,shoulders],'bench incline dbbench machinepress pushup lib-chest-1 lib-chest-3 lib-chest-4 lib-chest-5 lib-chest-7 lib-chest-8 lib-decline-bb lib-decline-db lib-smith-flat lib-smith-incline lib-floor-bb lib-squeeze-db lib-single-db-bench lib-band-chest lib-cable-chest lib-knee-pushup lib-band-pushup lib-archer-pushup');
  link([shoulders],'fly crossover lib-chest-2 lib-chest-6 lib-incline-fly lib-cable-bench-fly lib-band-fly');
  link([biceps,arms],'pulldown pullup assisted lib-back-4 lib-back-6 lib-chin-up lib-band-pullup lib-ring-pullup lib-lat-neutral lib-lat-reverse');
  link([biceps,shoulders,traps],'row dbrow onearm lib-back-1 lib-back-2 lib-back-3 lib-back-5 lib-back-7 lib-back-8 lib-row-single-cable lib-row-wide-cable lib-row-db lib-row-pendlay lib-row-meadows');
  link([chest,triceps],'straight lib-pullover-db lib-pullover-machine');
  link([glutes,hams,quads,traps],'lib-deadlift-bb lib-deadlift-trap');
  link([glutes,hams],'lib-back-extension');
  link([triceps,traps],'ohp lib-delt-1 lib-delt-2 lib-delt-6 lib-delt-9 lib-delt-11 lib-press-db-standing lib-press-bb-seated lib-press-smith lib-press-band lib-press-z lib-press-kb-double lib-pike-pushup');
  link([back,traps],'rear facepull lib-delt-4 lib-delt-8 lib-rear-cable lib-rear-bench lib-rear-row');
  link([traps],'lateral lib-delt-3 lib-delt-7 lib-delt-10 lib-raise-seated lib-raise-side-lying lib-raise-machine');
  link([chest,shoulders],'lib-tri-1 lib-tri-2 lib-tri-7 lib-tri-9 lib-press-close-db lib-press-close-smith lib-press-close-floor lib-diamond-pushup lib-dip-assisted lib-dip-band');
  link([glutes,inner],'legpress goblet split lunge lib-quad-1 lib-quad-2 lib-quad-3 lib-quad-4 lib-quad-5 lib-quad-6 lib-quad-7 lib-quad-8 lib-quad-10 lib-air-squat lib-box-squat lib-db-squat lib-front-kb lib-landmine-squat lib-heel-squat lib-assisted-pistol lib-split-squat lib-walking-lunge lib-smith-lunge lib-step-down lib-sled-horizontal');
  link([glutes,back],'rdl lib-ham-1 lib-ham-6 lib-ham-7 lib-ham-10 lib-rdl-kb lib-rdl-smith lib-rdl-band lib-rdl-cable lib-rdl-kickstand lib-rdl-landmine lib-stiff-db lib-good-morning-seated lib-ghr');
  link([hams],'hipthrust lib-glute-1 lib-glute-2 lib-glute-9 lib-glute-10 lib-glute-14 lib-bridge-db lib-bridge-elevated lib-bridge-march lib-thrust-machine lib-thrust-smith lib-thrust-single lib-thrust-band');
  link([hams,back],'lib-glute-11 lib-swing-kb');
  link([quads,hams,inner,back],'lib-sumo-deadlift');
  link([quads],'lib-step-side');
  link([quads,glutes],'lib-lunge-side lib-lunge-slide lib-cossack lib-sumo-kb');
  link([glutes,hams],'lib-adduct-bridge');
  link([shoulders,back],'lib-core-6 lib-roll-ball');
  link([shoulders],'lib-core-10 lib-climber lib-plank-taps');
  link([back],'lib-scap-pullup lib-scap-row');
  link([biceps],'lib-curl-pronated');

  let catalog;
  function secondary(e){
    if(!catalog)catalog=new Map([...DEFAULT.flatMap(d=>d.exercises),...extras,...additionalExercises].map(x=>[x.id,x]));
    const original=catalog.get(e.id);
    if(!original||original.name!==e.name||original.group!==e.group)return [];
    return helpers.get(e.id) || (e.group===biceps?[arms]:[]);
  }

  // One side of each figure, mirrored around the vertical axis.
  const base='M0 4 Q14 4 14 19 L13 29 9 36 9 43 23 50 38 54 Q48 57 49 75 L54 102 Q62 112 64 129 L69 146 76 157 74 161 70 157 72 172 66 177 59 166 59 148 47 128 42 110 34 85 24 118 26 137 Q35 167 30 190 L25 222 Q31 238 26 256 L21 287 28 301 27 306 10 306 8 299 12 287 8 256 9 221 3 182 0 165Z';
  const common=[
    [arms,'M43 106 Q54 99 59 116 L67 146 60 148 48 127Z M55 110 L61 143 60 131Z'],
    [shoulders,'M23 51 Q49 51 48 78 L35 72 Q32 60 23 51Z']
  ];
  const front=[
    [traps,'M9 42 L26 51 8 48Z'],
    [chest,'M2 57 Q15 50 26 56 L35 75 Q25 87 2 80Z'],
    [biceps,'M35 74 L47 79 Q54 94 48 104 Q38 101 35 74Z'],
    [abs,'M2 84 L13 84 14 95 2 95Z M2 97 L14 97 13 107 2 107Z M2 109 L13 109 11 120 2 120Z M2 122 L11 122 6 143 2 146Z M16 85 L30 81 24 107 15 115Z M15 118 L23 110 25 133 10 143Z'],
    [inner,'M2 149 L22 138 Q8 164 5 184 L2 164Z'],
    [quads,'M25 138 Q36 172 24 211 L18 202 20 164 12 194 16 214 10 216 Q0 187 25 138Z'],
    [calves,'M10 230 Q5 245 14 277 L16 254Z M24 228 Q33 245 21 274 L20 254Z']
  ];
  const rear=[
    [traps,'M1 38 L9 42 28 54 14 64 2 91Z'],
    [back,'M3 94 L16 65 29 59 35 81 24 113 9 125Z M3 98 L8 126 21 136 2 140Z'],
    [triceps,'M35 74 L47 79 53 101 45 97 43 105Z'],
    [glutes,'M2 143 Q12 132 25 137 L30 163 Q16 176 2 165Z'],
    [hams,'M6 169 Q19 175 29 165 L26 200 22 217 16 202 12 217Z'],
    [calves,'M15 225 Q3 238 13 260 L18 253 18 235Z M21 224 Q33 243 22 262 L19 251Z']
  ];
  function figure(isBack,shade,mini=false){
    const label=isBack?'Сзади':'Спереди';
    const paths=[...common,...(isBack?rear:front)].map(([name,d])=>
      `<path data-muscle="${name}" d="${d}" style="fill:${shade(name)}"><title>${name}</title></path>`).join('');
    const half=`<path class="body-outline" d="${base}"/>${paths}`;
    const svg=`<svg viewBox="-80 0 160 311" role="img" aria-label="${label}">${half}<g transform="scale(-1 1)">${half}</g></svg>`;
    return mini?svg:`<figure>${svg}<figcaption>${label}</figcaption></figure>`;
  }
  function figures(shade){
    return `<div class="muscle-figures">${figure(false,shade)}${figure(true,shade)}</div>`;
  }
  function exercise(e){
    const other=secondary(e);
    const shade=name=>name===e.group?'var(--primary-zone)':other.includes(name)?'var(--helper-zone)':'var(--idle-zone)';
    return `<div class="muscle-map">
      ${figures(shade)}
      <div class="muscle-key"><div><i></i>Основная группа</div><b>${esc(e.group)}</b>
      ${other.length?`<div><i class="helper"></i>Также работают</div><b>${other.join(' · ')}</b>`:''}</div>
      <p class="hint-text">${names.includes(e.group)?'Схема ориентировочная. Работа мышц зависит от техники.':'Для этой группы пока нет области на схеме.'}</p>
    </div>`;
  }
  function regions(exercises){
    const main=new Set(exercises.map(e=>e.group));
    const extra=[...new Set(exercises.flatMap(secondary))].filter(name=>!main.has(name));
    const shade=name=>main.has(name)?'var(--primary-zone)':extra.includes(name)?'var(--helper-zone)':'var(--idle-zone)';
    return {main,extra,shade};
  }
  function compact(exercises,thumbnail=false){
    if(!exercises.length)return '';
    const {main,extra,shade}=regions(exercises);
    const primary=[...main].map(esc).join(' · ');
    const diagrams=`<span class="mini-figures" aria-hidden="true">${figure(false,shade,true)}${figure(true,shade,true)}</span>`;
    if(thumbnail)return `<span class="muscle-map muscle-thumb" aria-hidden="true">${diagrams}</span>`;
    return `<span class="muscle-map muscle-strip">
      ${diagrams}
      <span class="zone-list">
        <span><i></i>Основные</span><strong>${primary}</strong>
        ${extra.length?`<span><i class="helper"></i>Также работают</span><strong>${extra.join(' · ')}</strong>`:''}
      </span>
    </span>`;
  }
  function plan(exercises){
    const {main,extra,shade}=regions(exercises);
    return `<div class="muscle-map plan-map">
      ${figures(shade)}
      <div class="muscle-key">
        <div><i></i>Основные группы</div><b>${[...main].map(esc).join(' · ')}</b>
        ${extra.length?`<div><i class="helper"></i>Также работают</div><b>${extra.join(' · ')}</b>`:''}
      </div>
    </div>`;
  }
  function load(exercises){
    const counts=new Map();
    for(const e of exercises){
      const n=e.log.filter(s=>s.done).length;
      if(!n)continue;
      const group=e.group.trim();
      const rows=counts.get(group)||new Map();
      rows.set(e.name,(rows.get(e.name)||0)+n);
      counts.set(group,rows);
    }
    const totals=new Map([...counts].map(([group,rows])=>[group,[...rows.values()].reduce((a,b)=>a+b,0)]));
    const max=Math.max(1,...totals.values());
    const shade=name=>totals.has(name)?`var(--zone-${Math.ceil(totals.get(name)*3/max)})`:'var(--idle-zone)';
    const entries=[...totals].sort((a,b)=>b[1]-a[1]);
    return `<div class="muscle-map load-map">
      ${figures(shade)}
      <div class="muscle-breakdown">
      ${entries.length?`<div class="heat-key">Меньше <i></i><i></i><i></i> Больше</div>
      <p class="hint-text">Выполненные подходы по основной группе. Нажми на группу, чтобы увидеть упражнения.</p>
      ${entries.map(([group,n])=>`<details data-region="${esc(group)}">
        <summary><i style="background:${shade(group)}"></i>${esc(group)}<b>${n}</b></summary>
        ${[...counts.get(group)].map(([name,count])=>`<div>${esc(name)}<b>${count}</b></div>`).join('')}
      </details>`).join('')}`:'<p class="hint-text">За этот период нет выполненных подходов.</p>'}
      </div></div>`;
  }
  document.addEventListener('click',event=>{
    const path=event.target.closest('.load-map [data-muscle]');
    if(!path)return;
    const map=path.closest('.load-map');
    const target=[...map.querySelectorAll('details')].find(el=>el.dataset.region===path.dataset.muscle);
    if(target){
      target.open=true;
      target.querySelector('summary').focus({preventScroll:true});
      target.scrollIntoView({block:'nearest'});
    }
  });
  return {exercise,load,plan,compact};
})();
