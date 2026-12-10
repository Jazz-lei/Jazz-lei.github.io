/* ===== 곡 목록 =====
   곡을 추가하려면 아래에 한 덩어리를 더 넣으세요.
   id    : 주소 이름 (song.html#id), 영문·숫자·하이픈
   title : 홈페이지 목록에 보일 제목
   name  : 연습 페이지 제목. {key} 자리에 지금 키 이름이 들어가요
   key   : 원래 키. 마이너 곡은 끝에 m (예: 'Gm')
   open  : (선택) 처음 열 때 키. 없으면 key와 같아요
   notes : (선택) 연습 페이지 위에 보일 설명
   cat   : (선택) 'basic'이면 Basic Practice, 없으면 Song Practice
   methods: (선택) 연습법 목록 'bebop' · 'chordtone' · 'arpeggio' · 'enclosure' · 'combo' · 'lick'(Jazz Lick 10 릭) · 'parker'(찰리 파커 릭) · 'garland'(레드 갈랜드 릭). 없으면 비밥 스케일만
   코드 끝에 !를 붙이면(D7!) III7·VI7·VII7 자동 ♭9·♭13 규칙을 적용하지 않아요
   'F#dim7=D7alt'처럼 쓰면 악보에는 앞의 코드, 연주는 뒤의 코드 스케일로 해요
   bars  : 마디마다 코드. 한 마디에 1개, 2개(2박씩) 또는 4개(1박씩)
           코드 표기 예: F7, Bb7, Cm7, Am7b5, D7alt, Eb7#11, Cmaj7, C6, Cm6, CmMaj7, Bdim7
           (반음 아래로 해결하는 도미넌트는 #11을 안 적어도 자동으로 #11 스케일) */
window.SONGS=[
  { id:'major-251', cat:'basic', methods:['bebop','chordtone','arpeggio','enclosure','combo'], title:'Major II-V-I', name:'Major II-V-I', key:'C', bars:[
    'Dm7', 'G7', 'Cmaj7', 'C6' ] },
  { id:'minor-251', cat:'basic', methods:['bebop','chordtone','arpeggio','enclosure','combo'], title:'Minor II-V-I', name:'Minor II-V-I', key:'Cm', bars:[
    'Dm7b5', 'G7alt', 'CmMaj7', 'Cm6' ] },
  { id:'jazz-blues', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Jazz Blues', name:'Jazz Blues', key:'F', bars:[
    'F7', 'Bb7', 'F7', 'Cm7 F7',
    'Bb7', 'Bb7', 'F7', 'Am7b5 D7alt',
    'Gm7', 'C7', 'F7 D7alt', 'Gm7 C7' ] },
  { id:'days-of-wine-and-roses', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Days of Wine and Roses', name:'Days of Wine and Roses', key:'F', bars:[
    'Fmaj7', 'Eb7', 'D7alt', 'D7alt',
    'Gm7', 'Gm7', 'Bbm6', 'Eb7#11',
    'Am7', 'Dm7', 'Gm7', 'C7',
    'Em7b5 A7b9', 'Dm7 G7', 'Gm7', 'C7',
    'Fmaj7', 'Eb7', 'D7alt', 'D7alt',
    'Gm7', 'Gm7', 'Bbm6', 'Eb7#11',
    'Am7', 'Dm7', 'Bm7b5', 'Bb7',
    'Am7 D7alt', 'Gm7 C7', 'F6', 'Gm7 C7' ] },
  { id:'rhythm-changes', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Rhythm Changes', name:'Rhythm Changes', key:'Bb', bars:[
    'Bbmaj7 G7', 'Cm7 F7', 'Dm7 G7', 'Cm7 F7', 'Fm7 Bb7', 'Ebmaj7 Ebm6', 'Dm7 G7', 'Cm7 F7',
    'Bbmaj7 G7', 'Cm7 F7', 'Dm7 G7', 'Cm7 F7', 'Fm7 Bb7', 'Ebmaj7 Ebm6', 'Cm7 F7', 'Bb6',
    'D7!', 'D7!', 'G7!', 'G7!', 'C7', 'C7', 'F7', 'F7',
    'Bbmaj7 G7', 'Cm7 F7', 'Dm7 G7', 'Cm7 F7', 'Fm7 Bb7', 'Ebmaj7 Ebm6', 'Cm7 F7', 'Bb6' ] },
  { id:'all-of-me', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'All of Me', name:'All of Me', key:'C', bars:[
    'Cmaj7', 'Cmaj7', 'E7', 'E7', 'A7', 'A7', 'Dm7', 'Dm7',
    'E7', 'E7', 'Am7', 'Am7', 'D7', 'D7', 'Dm7', 'G7',
    'Cmaj7', 'Cmaj7', 'E7', 'E7', 'A7', 'A7', 'Dm7', 'Dm7',
    'Fmaj7', 'Fm6', 'Cmaj7 Em7', 'A7', 'Dm7', 'G7', 'C6 Ebdim7', 'Dm7 G7' ] },
  { id:'autumn-leaves', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Autumn Leaves', name:'Autumn Leaves', key:'Em', open:'Gm', bars:[
    'Am7', 'D7', 'Gmaj7', 'Cmaj7', 'F#m7b5', 'B7alt', 'Em6', 'Em6',
    'Am7', 'D7', 'Gmaj7', 'Cmaj7', 'F#m7b5', 'B7alt', 'Em6', 'Em6',
    'F#m7b5', 'B7b9', 'Em6', 'Em6', 'Am7', 'D7', 'Gmaj7', 'Gmaj7',
    'F#m7b5', 'B7b9', 'Em7 Eb7', 'Dm7 Db7', 'Cmaj7', 'B7b9', 'Em6', 'Em6' ] },
  { id:'beautiful-love', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Beautiful Love', name:'Beautiful Love', key:'Dm', bars:[
    'Em7b5', 'A7b9', 'Dm6', 'Dm6', 'Gm7', 'C7', 'Fmaj7', 'Em7b5 A7alt',
    'Dm6', 'Gm7', 'Bb7', 'Em7b5 A7alt', 'Dm6', 'G7#11', 'Em7b5', 'A7b9',
    'Em7b5', 'A7b9', 'Dm6', 'Dm6', 'Gm7', 'C7', 'Fmaj7', 'Em7b5 A7alt',
    'Dm6', 'Gm7', 'Bb7', 'Em7b5 A7alt', 'Dm6', 'Bb7 A7alt', 'Dm6', 'Dm6' ] },
  { id:'green-dolphin-street', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Green Dolphin Street', name:'Green Dolphin Street', key:'C', bars:[
    'Cmaj7', 'Cmaj7', 'Cm7', 'Cm7', 'D7/C', 'Dbmaj7/C', 'Cmaj7', 'Cmaj7',
    'Dm7', 'G7', 'Cmaj7', 'Cmaj7', 'Fm7', 'Bb7', 'Ebmaj7', 'Ebmaj7 G7',
    'Cmaj7', 'Cmaj7', 'Cm7', 'Cm7', 'D7/C', 'Dbmaj7/C', 'Cmaj7', 'Cmaj7',
    'Dm7 Dm7/C', 'Bm7b5 E7b9', 'Am7 Am7/G', 'F#m7b5 B7', 'Em7 A7', 'Dm7 G7', 'Cmaj7', 'Dm7 G7' ] },
  { id:'have-you-met-miss-jones', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Have You Met Miss Jones', name:'Have You Met Miss Jones', key:'F',
    notes:['<b>F♯°7 → D7(♭9,♭13)</b> F♯°7(F♯ A C E♭)은 D7(♭9)에서 근음 D를 뺀 소리예요. 다음 마디 Gm7으로 가는 V7(D7)과 같은 역할이라, 연주는 D7(♭9,♭13) 비밥 스케일로 해요.'],
    bars:[
    'Fmaj7', 'F#dim7=D7alt', 'Gm7', 'C7', 'Am7', 'Dm7', 'Gm7', 'C7',
    'Fmaj7', 'F#dim7=D7alt', 'Gm7', 'C7', 'Am7', 'Dm7', 'Cm7', 'F7',
    'Bbmaj7', 'Abm7 Db7', 'Gbmaj7', 'Em7 A7!', 'Dmaj7', 'Abm7 Db7', 'Gbmaj7', 'Gm7 C7',
    'Fmaj7', 'F#dim7=D7alt', 'Gm7', 'C7 Bb7', 'Am7 D7', 'Gm7 C7', 'Fmaj7', 'Gm7 C7' ] },
  { id:'how-high-the-moon', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'How High the Moon', name:'How High the Moon', key:'G', bars:[
    'Gmaj7', 'Gmaj7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Am7b5 D7', 'Gmaj7', 'Am7 D7b9', 'Bm7 Bb7', 'Am7 D7', 'Gmaj7', 'Am7 D7',
    'Gmaj7', 'Gmaj7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Am7b5 D7', 'Gmaj7', 'Am7 D7b9', 'Bm7 Bb7', 'Am7 D7', 'G6', 'Am7 D7' ] },
  { id:'out-of-nowhere', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Out of Nowhere', name:'Out of Nowhere', key:'G', bars:[
    'Gmaj7', 'Gmaj7', 'Bbm7', 'Eb7', 'Gmaj7', 'Gmaj7', 'Bm7', 'E7b9',
    'Am7', 'E7b9', 'Am7', 'Am7', 'Eb7', 'Eb7', 'D7sus4', 'D7b9',
    'Gmaj7', 'Gmaj7', 'Bbm7', 'Eb7', 'Gmaj7', 'Gmaj7', 'Bm7', 'E7b9',
    'Am7', 'E7b9', 'Am7', 'Cm6', 'Bm7 Bbdim7', 'Am7 D7', 'G6', 'Am7 D7' ] },
  { id:'yardbird-suite', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Yardbird Suite', name:'Yardbird Suite', key:'C', bars:[
    'C6', 'Fm7 Bb7', 'C7 Bb7', 'A7', 'D7', 'G7', 'Em7 A7', 'Dm7 G7',
    'C6', 'Fm7 Bb7', 'C7 Bb7', 'A7', 'D7', 'G7', 'C6', 'F#m7b5 B7b9',
    'Em7', 'F#m7b5 B7b9', 'Em7', 'A7', 'Dm7', 'Em7b5 A7', 'D7', 'Dm7 G7',
    'C6', 'Fm7 Bb7', 'C7 Bb7', 'A7', 'D7', 'G7', 'C6', 'Dm7 G7' ] },
  { id:'confirmation', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Confirmation', name:'Confirmation', key:'F', bars:[
    'Fmaj7', 'Em7b5 A7b9', 'Dm7 G7', 'Cm7 F7', 'Bb7', 'Am7 D7', 'G7', 'C7b9',
    'Fmaj7', 'Em7b5 A7b9', 'Dm7 G7', 'Cm7 F7', 'Bb7', 'Am7 D7', 'Gm7 C7', 'Fmaj7',
    'Cm7', 'F7', 'Bbmaj7', 'Bbmaj7', 'Ebm7', 'Ab7', 'Dbmaj7', 'Gm7 C7alt',
    'Fmaj7', 'Em7b5 A7b9', 'Dm7 G7', 'Cm7 F7', 'Bb7', 'Am7 D7', 'Gm7 C7', 'Fmaj7 C7' ] },
  { id:'all-the-things-you-are', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'All the Things You Are', name:'All the Things You Are', key:'Ab', bars:[
    'Fm7', 'Bbm7', 'Eb7', 'Abmaj7', 'Dbmaj7', 'Dm7 G7!', 'Cmaj7', 'Cmaj7',
    'Cm7', 'Fm7', 'Bb7', 'Ebmaj7', 'Abmaj7', 'Am7 D7', 'Gmaj7', 'Gmaj7',
    'Am7', 'D7', 'Gmaj7', 'Gmaj7', 'F#m7b5', 'B7b9', 'Emaj7', 'C7b13',
    'Fm7', 'Bbm7', 'Eb7', 'Abmaj7', 'Dbmaj7', 'DbmMaj7', 'Cm7', 'Bdim7',
    'Bbm7', 'Eb7', 'Abmaj7', 'Gm7b5 C7b9' ] },
  { id:'there-will-never-be-another-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'There Will Never Be Another You', name:'There Will Never Be Another You', key:'Eb', bars:[
    'Ebmaj7', 'Ebmaj7', 'Dm7b5', 'G7b9', 'Cm7', 'Cm7', 'Bbm7', 'Eb7',
    'Abmaj7', 'Db7#11', 'Ebmaj7', 'Cm7', 'F7', 'F7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Ebmaj7', 'Dm7b5', 'G7b9', 'Cm7', 'Cm7', 'Bbm7', 'Eb7',
    'Abmaj7', 'Db7#11', 'Ebmaj7', 'Am7b5 D7', 'Ebmaj7 Ab7', 'Gm7 C7', 'Fm7 Bb7', 'Eb6 Bb7' ] },
  { id:'tune-up', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Tune Up', name:'Tune Up', key:'D', bars:[
    'Em7', 'A7', 'Dmaj7', 'Dmaj7', 'Dm7', 'G7', 'Cmaj7', 'Cmaj7', 'Cm7', 'F7', 'Bbmaj7', 'Gm7', 'Em7', 'F7', 'Bbmaj7', 'A7',
    'Em7', 'A7', 'Dmaj7', 'Dmaj7', 'Dm7', 'G7', 'Cmaj7', 'Cmaj7', 'Cm7', 'F7', 'Bbmaj7', 'Gm7', 'Em7', 'A7', 'Dmaj7', 'Dmaj7' ] },
  { id:'solar', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Solar', name:'Solar', key:'Cm', bars:[
    'Cm6', 'Cm6', 'Gm7', 'C7!', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7', 'Ebmaj7', 'Ebm7 Ab7', 'Dbmaj7', 'Dm7b5 G7b9' ] },
  { id:'lady-bird', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Lady Bird', name:'Lady Bird', key:'C', bars:[
    'Cmaj7', 'Cmaj7', 'Fm7', 'Bb7', 'Cmaj7', 'Cmaj7', 'Bbm7', 'Eb7',
    'Abmaj7', 'Abmaj7', 'Am7', 'D7', 'Dm7', 'G7', 'Cmaj7 Ebmaj7', 'Abmaj7 Dbmaj7' ] },
  { id:'what-is-this-thing-called-love', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'What Is This Thing Called Love', name:'What Is This Thing Called Love', key:'C', bars:[
    'Gm7b5', 'C7b9', 'Fm6', 'Fm6', 'Dm7b5', 'G7#5', 'Cmaj7', 'Cmaj7',
    'Gm7b5', 'C7b9', 'Fm6', 'Fm6', 'Dm7b5', 'G7#5', 'Cmaj7', 'Cmaj7',
    'Cm7', 'F7', 'Bbmaj7', 'Bbmaj7', 'Ab7', 'Ab7', 'Dm7b5', 'G7',
    'Gm7b5', 'C7b9', 'Fm6', 'Fm6', 'Dm7b5', 'G7#5', 'Cmaj7', 'Cmaj7' ] },
  { id:'just-friends', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Just Friends', name:'Just Friends', key:'G', bars:[
    'Cmaj7', 'Cmaj7', 'Cm7', 'F7', 'Gmaj7', 'Gmaj7', 'Bbm7', 'Eb7',
    'Am7', 'D7', 'Gmaj7', 'Em7', 'A7', 'A7', 'Am7 D7', 'Dm7 G7',
    'Cmaj7', 'Cmaj7', 'Cm7', 'F7', 'Gmaj7', 'Gmaj7', 'Bbm7', 'Eb7',
    'Am7', 'D7', 'F#m7b5 B7b9', 'Em7', 'A7', 'Am7 D7', 'G6', 'Dm7 G7' ] },
  { id:'satin-doll', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Satin Doll', name:'Satin Doll', key:'C', bars:[
    'Dm7 G7', 'Dm7 G7', 'Em7 A7', 'Em7 A7', 'Am7 D7', 'Abm7 Db7', 'Cmaj7 F7', 'Em7 A7',
    'Dm7 G7', 'Dm7 G7', 'Em7 A7', 'Em7 A7', 'Am7 D7', 'Abm7 Db7', 'Cmaj7', 'Cmaj7',
    'Gm7 C7', 'Gm7 C7', 'Fmaj7', 'Fmaj7', 'Am7 D7', 'Am7 D7', 'G7', 'G7',
    'Dm7 G7', 'Dm7 G7', 'Em7 A7', 'Em7 A7', 'Am7 D7', 'Abm7 Db7', 'Cmaj7 F7', 'Em7 A7' ] },
  { id:'afternoon-in-paris', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Afternoon in Paris', name:'Afternoon in Paris', key:'C', bars:[
    'Cmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Abmaj7', 'Dm7 G7#9', 'Cmaj7', 'Dm7 G7',
    'Cmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Abmaj7', 'Dm7 G7#9', 'Cmaj7', 'Cmaj7',
    'Dm7', 'G7', 'Cmaj7/E', 'A7', 'Dm7', 'G7', 'Cmaj7', 'Dm7 G7',
    'Cmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Abmaj7', 'Dm7 G7#9', 'Cmaj7', 'Dm7 G7' ] },
  { id:'all-of-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'All of You', name:'All of You', key:'Eb', bars:[
    'Abm6', 'Ebmaj7', 'Fm7b5', 'Bb7', 'Abm6', 'Ebmaj7', 'Fm7b5', 'Bb7',
    'Eb6/G', 'Gbdim7', 'Fm7', 'Bb7', 'Ebmaj7 D7', 'Db7 C7', 'Fm7', 'Bb7',
    'Abm6', 'Ebmaj7', 'Fm7b5', 'Bb7', 'Abm6', 'Ebmaj7', 'Gm7', 'C7',
    'Abmaj7', 'Am7b5 D7b9', 'Gm7', 'C7', 'Fm7', 'Bb7', 'Eb6', 'Eb6' ] },
  { id:'alone-together', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Alone Together', name:'Alone Together', key:'Dm', bars:[
    'Dm6', 'Em7b5 A7b9', 'Dm6', 'Em7b5 A7b9', 'Dm6', 'Am7b5 D7b9', 'Gm7', 'Gm7',
    'Bm7 E7', 'Gm7 C7', 'Fmaj7', 'Em7b5 A7b9', 'Dmaj7', 'Dmaj7', 'Dm6', 'Em7b5 A7b9',
    'Dm6', 'Em7b5 A7b9', 'Dm6', 'Am7b5 D7b9', 'Gm7', 'Gm7', 'Bm7 E7', 'Gm7 C7',
    'Fmaj7', 'Em7b5 A7b9', 'Dmaj7', 'Dmaj7', 'Am7b5', 'D7b9', 'Gm6', 'Gm6',
    'Gm7b5', 'C7b9', 'Fmaj7', 'Em7b5 A7b9', 'Dm6', 'Em7b5 A7b9', 'Dm6', 'Em7b5 A7b9',
    'Dm6 Bm7b5', 'Bb7 A7b9', 'Dm6', 'Em7b5 A7b9' ] },
  { id:'indiana-back-home-again-in-indiana', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Indiana (Back Home Again in Indiana)', name:'Indiana (Back Home Again in Indiana)', key:'F', bars:[
    'Fmaj7 Eb7', 'D7', 'G7', 'G7', 'Gm7', 'C7', 'Fmaj7', 'Cm7 F7',
    'Bbmaj7', 'Bbm7 Eb7', 'Fmaj7', 'D7', 'G7', 'G7', 'Gm7', 'C7',
    'Fmaj7 Eb7', 'D7', 'G7', 'G7', 'Em7b5', 'A7b9', 'Dm6', 'Em7b5 A7b9',
    'Dm6', 'Em7b5 A7', 'Dm6 Dm7/C', 'Bdim7', 'Am7 D7', 'Gm7 C7', 'F6 F#dim7', 'Gm7 C7' ] },
  { id:'bernies-tune', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Bernie\'s Tune', name:'Bernie\'s Tune', key:'Dm', bars:[
    'Dm7', 'Dm7', 'Bb7#11', 'Bb7#11', 'Em7b5', 'A7b9', 'Dm7', 'Em7b5 A7b9',
    'Dm7', 'Dm7', 'Bb7#11', 'Bb7#11', 'Em7b5', 'A7b9', 'Dm7', 'Cm7 F7',
    'Bb6 Gm7', 'Cm7 F7', 'Bb6 Gm7', 'Cm7 F7', 'Bb6 Gm7', 'Cm7 F7', 'Bb6', 'Em7b5 A7b9',
    'Dm7', 'Dm7', 'Bb7#11', 'Bb7#11', 'Em7b5', 'A7b9', 'Dm7', 'Dm7' ] },
  { id:'broadway', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Broadway', name:'Broadway', key:'Bb', bars:[
    'Bbmaj7', 'Bbmaj7', 'Eb7', 'Eb7', 'Cm7', 'F7', 'Bbmaj7 G7', 'Cm7 F7',
    'Bbmaj7', 'Bbmaj7', 'Eb7', 'Eb7', 'Cm7', 'F7', 'Bb6', 'Bb6',
    'Fm7', 'Bb7', 'Ebmaj7', 'Ebmaj7', 'Ebm7', 'Ab7', 'Dbmaj7', 'Cm7 F7',
    'Bbmaj7', 'Bbmaj7', 'Eb7', 'Eb7', 'Cm7', 'F7', 'Bb6', 'Bb6' ] },
  { id:'but-not-for-me', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'But Not for Me', name:'But Not for Me', key:'Eb', bars:[
    'F7', 'Bb7', 'Ebmaj7 Ab7', 'Gm7 C7', 'F7', 'Bb7', 'Ebmaj7', 'Bbm7 Eb7',
    'Abmaj7', 'Db7', 'Ebmaj7', 'Cm7', 'Fm7', 'Fm7', 'Fm7', 'Bb7',
    'F7', 'Bb7', 'Ebmaj7 Ab7', 'Gm7 C7', 'F7', 'Bb7', 'Ebmaj7', 'Bbm7 Eb7',
    'Abmaj7', 'Db7', 'Ebmaj7 Ab7', 'Gm7 C7', 'Fm7', 'Bb7', 'Eb6', 'Eb6' ] },
  { id:'bye-bye-blackbird', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Bye Bye Blackbird', name:'Bye Bye Blackbird', key:'F', bars:[
    'Fmaj7', 'Gm7 C7', 'Fmaj7', 'Gm7 C7', 'Fmaj7', 'Am7b5 D7b9', 'Gm7', 'C7',
    'Gm7', 'D7', 'Gm7', 'C7', 'Gm7', 'C7', 'F6', 'F6',
    'F7', 'E7', 'Eb7', 'D7b9', 'Gm7', 'Gm7', 'Db7', 'C7',
    'Fmaj7', 'Gm7 C7', 'Fmaj7', 'Am7b5 D7b9', 'Gm7', 'C7', 'F6', 'Gm7 C7' ] },
  { id:'come-rain-or-come-shine', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Come Rain or Come Shine', name:'Come Rain or Come Shine', key:'F', bars:[
    'Fmaj7', 'Em7b5 A7b9', 'Dm7', 'Dm7', 'G7', 'C7', 'Fmaj7', 'Cm7 F7',
    'Bbm7', 'Fm7', 'Bbm7', 'Gm7 C7', 'Bm7b5 E7b9', 'Am7b5 D7b9', 'Am7b5 D7b9', 'Gm7 C7',
    'Fmaj7', 'Em7b5 A7b9', 'Dm7', 'Dm7', 'Bm7', 'E7', 'A7', 'A7',
    'D7', 'D7', 'G7', 'Bb7 A7b9', 'Dm6 Bm7b5', 'Em7b5 A7b9', 'Dm6', 'Gm7 C7' ] },
  { id:'dont-get-around-much-anymore', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Don\'t Get Around Much Anymore', name:'Don\'t Get Around Much Anymore', key:'C', bars:[
    'C6', 'C6', 'A7', 'A7', 'D7', 'G7', 'C6', 'G7',
    'C6', 'C6', 'A7', 'A7', 'D7', 'G7', 'C6', 'Gm7 C7',
    'F6', 'F#dim7', 'Cmaj7', 'C7', 'F6', 'F#m7b5 B7b9', 'Em7 Ebdim7', 'Dm7 G7',
    'C6', 'C6', 'A7', 'A7', 'D7', 'G7', 'C6', 'G7' ] },
  { id:'doxy', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Doxy', name:'Doxy', key:'Bb', bars:[
    'Bb7 D7', 'G7', 'C7 F7', 'Bb7', 'Bb7 D7', 'G7', 'C7', 'F7',
    'Bb7', 'Bb7', 'Eb7', 'Edim7', 'Bb7 D7', 'G7', 'C7 F7', 'Bb7 F7' ] },
  { id:'fly-me-to-the-moon', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Fly Me to the Moon', name:'Fly Me to the Moon', key:'C', bars:[
    'Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7b9', 'Am7 A7',
    'Dm7', 'G7', 'Cmaj7 F7', 'Em7 A7', 'Dm7', 'G7', 'Cmaj7', 'Bm7b5 E7b9',
    'Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7b9', 'Am7 A7',
    'Dm7', 'G7', 'Em7', 'A7', 'Dm7', 'G7', 'C6', 'Bm7b5 E7b9' ] },
  { id:'four', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Four', name:'Four', key:'Eb', bars:[
    'Ebmaj7', 'Ebmaj7', 'Ebm7', 'Ab7', 'Fm7', 'Fm7', 'Abm7', 'Db7',
    'Ebmaj7/G', 'F#m7 B7', 'Fm7', 'Bb7', 'Ebmaj7/G', 'F#m7 B7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Ebmaj7', 'Ebm7', 'Ab7', 'Fm7', 'Fm7', 'Abm7', 'Db7',
    'Ebmaj7/G', 'F#m7 B7', 'Fm7', 'Bb7', 'Gm7 Gbm7', 'Fm7 Bb7', 'Ebmaj7', 'Ebmaj7' ] },
  { id:'georgia-on-my-mind', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Georgia on My Mind', name:'Georgia on My Mind', key:'F', bars:[
    'Fmaj7', 'Em7b5 A7b9', 'Dm6 Dm6/C', 'G/B G/B Bbm7 Eb7', 'Am7 D7', 'Gm7 C7', 'Am7 D7', 'Gm7 C7#5',
    'Fmaj7', 'Em7b5 A7b9', 'Dm6 Dm6/C', 'G/B G/B Bbm7 Eb7', 'Am7 D7', 'Gm7 C7', 'F6', 'Em7b5 A7b9',
    'Dm6 A7b9', 'Dm6 Bb7', 'Dm6 A7b9', 'Dm6 G7/B', 'Dm6 A7b9', 'Dm6 Dm6 Bm7b5 E7', 'Am7 D7', 'Gm7 C7',
    'Fmaj7', 'Em7b5 A7b9', 'Dm6 Dm6/C', 'G/B G/B Bbm7 Eb7', 'Am7 D7', 'Gm7 C7', 'F6', 'Gm7 C7' ] },
  { id:'groovin-high', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Groovin\' High', name:'Groovin\' High', key:'Eb', bars:[
    'Ebmaj7', 'Ebmaj7', 'Am7', 'D7', 'Ebmaj7', 'Ebmaj7', 'Gm7', 'C7',
    'F7', 'F7', 'Fm7', 'Bb7', 'Gm7', 'F#m7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Ebmaj7', 'Am7', 'D7', 'Ebmaj7', 'Ebmaj7', 'Gm7', 'C7',
    'F7', 'F7', 'Fm7', 'Bb7', 'Fm7', 'Abm7 Db7', 'Eb6', 'Fm7 Bb7' ] },
  { id:'half-nelson', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Half Nelson', name:'Half Nelson', key:'C', bars:[
    'Cmaj7', 'Cmaj7', 'Fm7', 'Bb7', 'Cmaj7', 'Cmaj7', 'Bm7 E7', 'Bbm7 Eb7',
    'Abmaj7', 'Abmaj7', 'Am7', 'D7', 'Dm7', 'G7', 'Cmaj7 Ebmaj7', 'Abmaj7 Dbmaj7' ] },
  { id:'honeysuckle-rose', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Honeysuckle Rose', name:'Honeysuckle Rose', key:'F', bars:[
    'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'F6 F7/A', 'Bb6 C7', 'F6 Bb7', 'Am7 D7',
    'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'F6 F7/A', 'Bb6 C7', 'F6', 'F6',
    'F7', 'F7', 'Bb6', 'Bb6', 'G7', 'G7', 'C7', 'C7',
    'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'Gm7 C7', 'F6 F7/A', 'Bb6 C7', 'F6 Bb7', 'Am7 D7' ] },
  { id:'how-deep-is-the-ocean', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'How Deep Is the Ocean', name:'How Deep Is the Ocean', key:'Eb', bars:[
    'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Am7b5 D7b9', 'Gm7', 'Am7b5 D7b9', 'Gm7 Gb7', 'Fm7 Bb7',
    'Eb7', 'Eb7', 'Ab7', 'Ab7', 'B7', 'B7', 'Bb7', 'Dm7b5 G7b9',
    'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Am7b5 D7b9', 'Gm7', 'Am7b5 D7b9', 'Gm7 Gb7', 'Fm7 Bb7',
    'Ebmaj7', 'Gm7b5 C7b9', 'Fm7', 'Abm7 Db7', 'Ebmaj7 G7', 'Cm7 F7', 'Fm7 Bb7', 'Eb6 G7b9' ] },
  { id:'i-could-write-a-book', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I Could Write a Book', name:'I Could Write a Book', key:'C', bars:[
    'Cmaj7 Am7', 'Dm7 G7', 'Cmaj7 Am7', 'Dm7 G7', 'Cmaj7 Dm7', 'Em7 A7#9', 'Dm7', 'Bm7b5 E7b9',
    'Am7', 'Ab7 G7', 'F#m7b5 B7b9', 'Em7 A7', 'Am7', 'D7', 'Dm7', 'G7',
    'Cmaj7 Am7', 'Dm7 G7', 'Cmaj7 Am7', 'Dm7 G7', 'Cmaj7 Dm7', 'Em7 A7#9', 'Dm7', 'Bm7b5 E7b9',
    'Am7', 'Ab7', 'Gm7b5 C7b9', 'Fmaj7 Bb7', 'Em7 A7', 'Dm7 G7', 'C6', 'Dm7 G7' ] },
  { id:'i-hear-a-rhapsody', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I Hear a Rhapsody', name:'I Hear a Rhapsody', key:'Eb', bars:[
    'Cm7', 'Fm7 Bb7', 'Ebmaj7 Ab7', 'Gm7b5 C7b9', 'Fm7 Abm7', 'Bm7 Bb7', 'Ebmaj7', 'Dm7b5 G9#5',
    'Cm7', 'Fm7 Bb7', 'Ebmaj7 Ab7', 'Gm7b5 C7b9', 'Fm7 Abm7', 'Bm7 Bb7', 'Ebmaj7', 'Am7b5 D7b9',
    'Gm7', 'Am7b5 D7b9', 'Gm7', 'Cm7 F7', 'Bbmaj7', 'Fm7', 'Dm7b5 G7b9', 'G9#5',
    'Cm7', 'Fm7 Bb7', 'Ebmaj7 Ab7', 'Gm7b5 C7b9', 'Fm7 Abm7', 'Bm7 Bb7', 'Ebmaj7', 'Dm7b5 G9#5' ] },
  { id:'i-love-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I Love You', name:'I Love You', key:'F', bars:[
    'Gm7b5', 'C7b9', 'Fmaj7', 'Fmaj7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7',
    'Gm7b5', 'C7b9', 'Fmaj7', 'Bm7 E7!', 'Amaj7', 'Bm7 E7!', 'Amaj7', 'Amaj7',
    'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Am7b5', 'D7b9', 'Gm7', 'C7',
    'Gm7b5', 'C7b9', 'Fmaj7', 'Am7b5 D7b9', 'G7', 'C7', 'F6', 'F6' ] },
  { id:'i-remember-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I Remember You', name:'I Remember You', key:'F', bars:[
    'Fmaj7', 'Bm7 E7', 'Fmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Am7 D7', 'Gm7 C7',
    'Fmaj7', 'Bm7 E7', 'Fmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Fmaj7', 'Cm7 F7',
    'Bbmaj7', 'Em7 A7!', 'Dmaj7', 'Em7 A7!', 'Dmaj7', 'Dm7 G7', 'Cmaj7', 'Gm7 C7',
    'Fmaj7', 'Bm7 E7', 'Fmaj7', 'Cm7 F7', 'Bbmaj7', 'Bbm7 Eb7', 'Am7 D7', 'Bm7b5 Bb7',
    'Am7 D7', 'Gm7 C7', 'F6', 'Gm7 C7' ] },
  { id:'i-should-care', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I Should Care', name:'I Should Care', key:'C', bars:[
    'Dm7 G7', 'Em7 A7', 'Dm7 G7', 'Cmaj7', 'Em7b5', 'A7b9', 'Dm7', 'Fm7 Bb7',
    'Cmaj7', 'Bm7b5 E7b9', 'Gm7 C7', 'Fmaj7', 'Bm7b5 E7b9', 'Am7', 'Am7 D7', 'Dm7 G7',
    'F#m7b5 B7b9', 'Em7 A7', 'Dm7 G7', 'Cmaj7', 'Em7b5', 'A7b9', 'Dm7', 'Fm7 Bb7',
    'Cmaj7', 'Bm7b5 E7b9', 'Am7', 'D7', 'Dm7', 'G7', 'C6 F7', 'Em7 A7' ] },
  { id:'if-i-were-a-bell', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'If I Were a Bell', name:'If I Were a Bell', key:'F', bars:[
    'G7', 'C7', 'Fmaj7', 'Fmaj7', 'Am7b5', 'D7', 'G7', 'C7',
    'F6 F7/A', 'Bb6 C7', 'F6', 'Em7b5 A7', 'Dm7 Dm7/C', 'Bm7b5 E7!', 'Amaj7', 'Gm7 C7',
    'G7', 'C7', 'Fmaj7', 'Fmaj7', 'Am7b5', 'D7', 'G7', 'C7',
    'F6 F7/A', 'Bb6 Bdim7', 'F6/C Bb7', 'Am7b5 D7', 'Gm7', 'C7', 'F6', 'Am7b5 D7' ] },
  { id:'ill-remember-april', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'I\'ll Remember April', name:'I\'ll Remember April', key:'G', bars:[
    'Gmaj7', 'G6', 'Gmaj7', 'G6', 'Gm7', 'Gm6', 'Gm7', 'Gm6',
    'Am7b5', 'D7b9', 'Bm7b5', 'E7b9', 'Am7', 'D7', 'Gmaj7', 'Gmaj7',
    'Cm7', 'F7', 'Bbmaj7', 'Gm7', 'Cm7', 'F7', 'Bbmaj7', 'Bbmaj7',
    'Am7', 'D7', 'Gmaj7', 'Gmaj7', 'F#m7', 'B7!', 'Emaj7', 'Am7 D7' ] },
  { id:'impressions', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Impressions', name:'Impressions', key:'Dm', bars:[
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11',
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11',
    'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11',
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11' ] },
  { id:'in-a-mellow-tone', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'In a Mellow Tone', name:'In a Mellow Tone', key:'Ab', bars:[
    'Bb7', 'Eb7', 'Ab6', 'Ab6', 'Ebm7', 'Ab7', 'Dbmaj7', 'Dbmaj7',
    'Db6', 'Gb7', 'Ab6', 'F7', 'Bb7', 'Bb7', 'Eb7', 'F7',
    'Bb7', 'Eb7', 'Ab6', 'Ab6', 'Ebm7', 'Ab7', 'Dbmaj7', 'Dbmaj7',
    'Db7', 'Ddim7', 'Ab6/Eb', 'F7', 'Bb7', 'Eb7', 'Ab6', 'F7' ] },
  { id:'it-could-happen-to-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'It Could Happen to You', name:'It Could Happen to You', key:'Eb', bars:[
    'Ebmaj7', 'Edim7', 'Fm7', 'F#dim7', 'Ebmaj7', 'Abmaj7', 'Gm7b5', 'C7b9',
    'Fm7', 'Bb7', 'Ebmaj7', 'Dm7b5 G7b9', 'Cm7', 'F7', 'Fm7', 'Bb7',
    'Ebmaj7', 'Edim7', 'Fm7', 'F#dim7', 'Ebmaj7', 'Abmaj7', 'Gm7b5', 'C7b9',
    'Fm7', 'Bb7', 'Ebmaj7 Ab7', 'Gm7b5 C7b9', 'Fm7', 'Bb7', 'Ebmaj7 Cm7', 'Fm7 Bb7' ] },
  { id:'it-dont-mean-a-thing', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'It Don\'t Mean a Thing', name:'It Don\'t Mean a Thing', key:'Bb', bars:[
    'Gm6 Gm6/F#', 'Gm6/F C7/E', 'Eb7 D7', 'Gm6', 'C7', 'C#dim7', 'Bb6/D', 'D7b5',
    'Gm6 Gm6/F#', 'Gm6/F C7/E', 'Eb7 D7', 'Gm6', 'C7', 'F7', 'Bb6', 'Bb6',
    'Fm7', 'Bb7', 'Eb6', 'Eb6', 'Gm7', 'C7', 'F7', 'D7',
    'Gm6 Gm6/F#', 'Gm6/F C7/E', 'Eb7 D7', 'Gm6', 'C7', 'C#dim7', 'Bb6', 'Bb6' ] },
  { id:'it-had-to-be-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'It Had to Be You', name:'It Had to Be You', key:'G', bars:[
    'Gmaj7 D7#5', 'Gmaj7 F7', 'E7 Bm7', 'E7', 'A7 Em7', 'A7 Em7', 'A7 Em7', 'A7',
    'D7', 'F#m7b5 B7b9', 'Em7 B7b9', 'Em7 Bb7#11', 'A7 Em7', 'A7', 'Am7', 'D7 D7#5',
    'Gmaj7 D7#5', 'Gmaj7 F7', 'E7 Bm7', 'E7', 'A7 Em7', 'A7 Em7', 'A7 Em7', 'A7 A7 Dm7 G7',
    'Cmaj7', 'F7', 'Gmaj7 B7b9', 'Em7 Bbdim7', 'D7/A Abdim7', 'D7/A D7', 'G6 E7', 'Am7 D7' ] },
  { id:'its-you-or-no-one', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'It\'s You or No One', name:'It\'s You or No One', key:'F', bars:[
    'Gm7', 'C7', 'Fmaj7 Bb7', 'Am7 D7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7',
    'Bbm7', 'Eb7', 'Abmaj7', 'Abmaj7', 'Cmaj7 Am7', 'Dm7 G7', 'Gm7', 'C7',
    'Gm7', 'C7', 'Fmaj7 Bb7', 'Am7 D7', 'Gm7', 'C7', 'Am7b5', 'D7b9',
    'Bm7b5', 'Bbm7 Eb7', 'Am7 Dm7', 'Abm7 Db7', 'Gm7', 'C7', 'F6', 'Am7 D7' ] },
  { id:'lullaby-of-birdland', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Lullaby of Birdland', name:'Lullaby of Birdland', key:'Ab', bars:[
    'Fm6 Dm7b5', 'G7 C7', 'Fm6', 'Bbm7 Eb7', 'Cm7 Fm7', 'Bbm7 Eb7', 'Abmaj7', 'Gm7b5 C7b9',
    'Fm6 Dm7b5', 'G7 C7', 'Fm6', 'Bbm7 Eb7', 'Cm7 Fm7', 'Bbm7 Eb7', 'Abmaj7 Eb7', 'Ab6',
    'Cm7b5 F7b9', 'Bbm7', 'Bbm7 Eb7b9', 'Abmaj7', 'Cm7b5 F7b9', 'Bbm7', 'Bbm7 Eb7b9', 'Abmaj7 C7b9',
    'Fm6 Dm7b5', 'G7 C7', 'Fm6', 'Bbm7 Eb7', 'Cm7 Fm7', 'Bbm7 Eb7', 'Abmaj7 Eb7', 'Ab6 Ab6 Gm7b5 C7' ] },
  { id:'mack-the-knife', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Mack the Knife', name:'Mack the Knife', key:'Bb', bars:[
    'Bb6', 'Bb6', 'Cm7', 'Cm7', 'F7', 'F7', 'Bb6', 'Bb6',
    'Gm7', 'Gm7', 'Cm7', 'Cm7', 'Cm7', 'Cm7 F7', 'Bb6', 'Bb6' ] },
  { id:'milestones', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Milestones', name:'Milestones', key:'Gm', bars:[
    'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7',
    'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7',
    'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6',
    'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6', 'Am6',
    'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7', 'Gm7' ] },
  { id:'my-romance', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'My Romance', name:'My Romance', key:'C', bars:[
    'Cmaj7 Fmaj7', 'Em7 Ebdim7', 'Dm7 G7', 'Cmaj7 E7', 'Am7 E7', 'Am7 A7', 'Dm7 G7', 'Cmaj7 C7',
    'Fmaj7 Bb7', 'Cmaj7 C7', 'Fmaj7 Bb7', 'Cmaj7', 'F#m7b5 B7b9', 'Em7 Bb7', 'Am7 D7', 'Dm7 G7',
    'Cmaj7 Fmaj7', 'Em7 Ebdim7', 'Dm7 G7', 'Cmaj7 E7', 'Am7 E7', 'Am7 A7', 'Dm7 G7', 'Cmaj7 C7',
    'Fmaj7 A7', 'Dm7 Dm7/C', 'Bm7b5 E7b9', 'Am7 Ab7', 'Cmaj7/G Am7', 'Dm7 G7', 'C6 Am7', 'Dm7 G7' ] },
  { id:'my-shining-hour', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'My Shining Hour', name:'My Shining Hour', key:'C', bars:[
    'Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7', 'Am7', 'Bm7b5', 'E7b9',
    'Am6', 'Am6', 'Bm7b5', 'E7b9', 'Am7', 'D7', 'Dm7', 'G7',
    'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7', 'C6/E Ebdim7', 'Dm7 G7',
    'Cmaj7', 'Cmaj7', 'Cmaj7 Dm7', 'Em7 Ebdim7', 'Dm7', 'G7', 'C6', 'Dm7 G7' ] },
  { id:'nardis', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Nardis', name:'Nardis', key:'Em', bars:[
    'Em7', 'Fmaj7', 'B7', 'Cmaj7', 'Am7', 'Fmaj7', 'Emaj7', 'Em7',
    'Em7', 'Fmaj7', 'B7', 'Cmaj7', 'Am7', 'Fmaj7', 'Emaj7', 'Em7',
    'Am7', 'Fmaj7', 'Am7', 'Fmaj7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7',
    'Em7', 'Fmaj7', 'B7', 'Cmaj7', 'Am7', 'Fmaj7', 'Emaj7', 'Em7' ] },
  { id:'night-and-day', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Night and Day', name:'Night and Day', key:'C', bars:[
    'Abmaj7', 'G7', 'Cmaj7', 'Cmaj7', 'Abmaj7', 'G7', 'Cmaj7', 'Cmaj7',
    'F#m7b5', 'Fm7', 'Em7', 'Ebdim7', 'Dm7', 'G7', 'Cmaj7', 'Cmaj7',
    'Abmaj7', 'G7', 'Cmaj7', 'Cmaj7', 'Abmaj7', 'G7', 'Cmaj7', 'Cmaj7',
    'F#m7b5', 'Fm7', 'Em7', 'Ebdim7', 'Dm7', 'G7', 'Cmaj7', 'Bb7',
    'Ebmaj7', 'Ebmaj7', 'Cmaj7', 'Cmaj7', 'Ebmaj7', 'Ebmaj7', 'Cmaj7', 'Cmaj7',
    'F#m7b5', 'Fm7', 'Em7', 'Ebdim7', 'Dm7', 'G7', 'C6', 'C6' ] },
  { id:'on-the-sunny-side-of-the-street', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'On the Sunny Side of the Street', name:'On the Sunny Side of the Street', key:'C', bars:[
    'C6', 'E7', 'Fmaj7', 'C6/G E7b9/G#', 'Am7', 'D7', 'Dm7 G7', 'Em7 A7 Dm7 G7',
    'C6', 'E7', 'Fmaj7', 'C6/G E7b9/G#', 'Am7', 'D7', 'Dm7 G7', 'C6',
    'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Am7', 'D7', 'Dm7', 'G7',
    'C6', 'E7', 'Fmaj7', 'C6/G E7b9/G#', 'Am7', 'D7', 'Dm7 G7', 'C6 G7' ] },
  { id:'ornithology', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Ornithology', name:'Ornithology', key:'G', bars:[
    'Gmaj7', 'Gmaj7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7',
    'Eb7', 'Am7b5 D7b9', 'Gm7', 'Am7b5 D7b9', 'Bm7', 'Em7', 'Am7', 'D7',
    'Gmaj7', 'Gmaj7', 'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Fm7', 'Bb7',
    'Eb7', 'Am7b5 D7b9', 'Gmaj7', 'Am7 D7', 'Bm7 E7', 'Am7 D7', 'G6', 'Am7 D7' ] },
  { id:'our-love-is-here-to-stay', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Our Love Is Here to Stay', name:'Our Love Is Here to Stay', key:'F', bars:[
    'G7', 'Gm7 C7', 'F6 Bb7', 'Am7 D7', 'G7', 'Gm7 C7', 'Eb7 D7', 'Bm7 E7',
    'Am7 D7', 'Gm7 C7', 'Fmaj7 Bbmaj7', 'Em7b5 A7', 'Dm7', 'G7', 'Gm7', 'C7 D7',
    'G7', 'Gm7 C7', 'F6 Bb7', 'Am7 D7', 'G7', 'Gm7 C7', 'Eb7 D7', 'Bm7 E7',
    'Am7 D7', 'Gm7 C7', 'Eb7 D7', 'Gm7 G#dim7', 'Am7 D7', 'Gm7 C7', 'F6', 'D7' ] },
  { id:'scrapple-from-the-apple', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Scrapple from the Apple', name:'Scrapple from the Apple', key:'F', bars:[
    'Gm7', 'C7', 'Gm7', 'C7', 'Fmaj7 F7/A', 'Bbmaj7 Bdim7', 'Fmaj7 Gm7', 'Am7 D7',
    'Gm7', 'C7', 'Gm7', 'C7', 'Fmaj7 F7/A', 'Bbmaj7 Bdim7', 'Fmaj7 C7', 'Fmaj7',
    'A7', 'A7', 'D7', 'D7', 'G7', 'G7', 'C7', 'C7',
    'Gm7', 'C7', 'Gm7', 'C7', 'Fmaj7 F7/A', 'Bbmaj7 Bdim7', 'Fmaj7 Gm7', 'Am7 D7' ] },
  { id:'so-what', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'So What', name:'So What', key:'Dm', bars:[
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11',
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11',
    'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11', 'Ebm11',
    'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11', 'Dm11' ] },
  { id:'softly-as-in-a-morning-sunrise', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Softly, as in a Morning Sunrise', name:'Softly, as in a Morning Sunrise', key:'Cm', bars:[
    'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9',
    'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Fm7 Bb7',
    'Ebmaj7', 'Ebmaj7', 'C7b9', 'C7b9', 'Fm7', 'F#dim7', 'Dm7b5', 'G7b9',
    'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9', 'Cm7', 'Dm7b5 G7b9' ] },
  { id:'stella-by-starlight', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Stella by Starlight', name:'Stella by Starlight', key:'Bb', bars:[
    'Em7b5', 'A7b9', 'Cm7', 'F7', 'Fm7', 'Bb7', 'Ebmaj7', 'Ab7',
    'Bbmaj7', 'Em7b5 A7b9', 'Dm7', 'Bbm7 Eb7', 'Fmaj7', 'Em7b5', 'Ebmaj7', 'D7b9',
    'G7b13', 'G7b13', 'Cm7', 'Cm7', 'Ab7#11', 'Ab7#11', 'Bbmaj7', 'Bbmaj7',
    'Em7b5', 'A7b9', 'Dm7b5', 'G7b9', 'Cm7b5', 'F7b9', 'Bbmaj7', 'Bbmaj7' ] },
  { id:'stompin-at-the-savoy', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Stompin\' at the Savoy', name:'Stompin\' at the Savoy', key:'Db', bars:[
    'Dbmaj7', 'Dbmaj7 Ab7', 'Dbmaj7', 'Dbmaj7 Ddim7', 'Ebm7', 'Ab7', 'Db6 Bbm7', 'Ebm7 Ab7',
    'Dbmaj7', 'Dbmaj7 Ab7', 'Dbmaj7', 'Dbmaj7 Ddim7', 'Ebm7', 'Ab7', 'Db6', 'Db7',
    'Gb7 G7', 'Gb7', 'B7 C7', 'B7', 'E7 F7', 'E7', 'A7', 'Ab7',
    'Dbmaj7', 'Dbmaj7 Ab7', 'Dbmaj7', 'Dbmaj7 Ddim7', 'Ebm7', 'Ab7', 'Db6', 'Ebm7 Ab7' ] },
  { id:'summertime', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Summertime', name:'Summertime', key:'Am', bars:[
    'Am7', 'Bm7b5 E7b13', 'Am7', 'Am7 A7b9', 'Dm7', 'F7', 'Bm7b5', 'E7b13',
    'Am7', 'Bm7b5 E7b13', 'Am7', 'D7 G7', 'Cmaj7 Am7', 'Bm7b5 E7b13', 'Am7', 'Bm7b5 E7b13' ] },
  { id:'sweet-georgia-brown', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Sweet Georgia Brown', name:'Sweet Georgia Brown', key:'Ab', bars:[
    'F7', 'F7', 'F7', 'F7', 'Bb7', 'Bb7', 'Bb7', 'Bb7',
    'Eb7', 'Eb7', 'Eb7', 'Eb7', 'Abmaj7', 'Bbm7 Eb7', 'Abmaj7', 'Gm7b5 C7b9',
    'F7', 'F7', 'F7', 'F7', 'Bb7', 'Bb7', 'Bb7', 'Bb7',
    'Fm6', 'Gm7b5 C7b9', 'Fm6', 'Bbm7 Eb7', 'Ab7 G7', 'Gb7 F7', 'Bb7 Eb7', 'Ab6' ] },
  { id:'take-the-a-train', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Take the A Train', name:'Take the A Train', key:'C', bars:[
    'C6', 'C6', 'D7#11', 'D7#11', 'Dm7', 'G7', 'C6', 'Dm7 G7',
    'C6', 'C6', 'D7#11', 'D7#11', 'Dm7', 'G7', 'C6', 'Gm7 C7',
    'Fmaj7', 'Fmaj7', 'Fmaj7', 'Fmaj7', 'D7', 'D7', 'Dm7', 'G7 G7b9',
    'C6', 'C6', 'D7#11', 'D7#11', 'Dm7', 'G7', 'C6', 'Dm7 G7' ] },
  { id:'the-song-is-you', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'The Song Is You', name:'The Song Is You', key:'C', bars:[
    'Cmaj7', 'Ebdim7', 'Dm7', 'G7', 'Cmaj7', 'A7', 'Dm7', 'G7',
    'Em7', 'A7', 'Dm7', 'G7', 'Fm7', 'Bb7', 'Em7 A7', 'Dm7 G7',
    'Cmaj7', 'Ebdim7', 'Dm7', 'G7', 'Cmaj7', 'A7', 'Dm7', 'G7',
    'Em7', 'A7', 'Dm7', 'G7', 'C6', 'C6', 'C6', 'F#m7b5 B7!',
    'Emaj7', 'Emaj7', 'F#m7', 'B7!', 'Emaj7', 'Emaj7', 'A#m7b5', 'D#7b9',
    'G#m7', 'G#m7', 'C#7', 'C#7', 'F#7', 'F#7', 'B7', 'B7',
    'Cmaj7', 'Ebdim7', 'Dm7', 'G7', 'Gm7', 'C7', 'Fmaj7', 'Bb7',
    'Em7', 'A7', 'Dm7', 'G7', 'C6', 'A7', 'Dm7', 'G7' ] },
  { id:'there-is-no-greater-love', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'There Is No Greater Love', name:'There Is No Greater Love', key:'Bb', bars:[
    'Bbmaj7', 'Eb7', 'Ab7#11', 'G7', 'C7', 'C7', 'Cm7', 'F7',
    'Bbmaj7', 'Eb7', 'Ab7#11', 'G7', 'C7', 'Cm7 F7', 'Bb6', 'Bb6',
    'Am7b5 D7b9', 'Gm6', 'Am7b5 D7b9', 'Gm6', 'Am7b5 D7b9', 'Gm6', 'C7', 'F7',
    'Bbmaj7', 'Eb7', 'Ab7#11', 'G7', 'C7', 'Cm7 F7', 'Bb6', 'Cm7 F7' ] },
  { id:'well-you-neednt', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Well, You Needn\'t', name:'Well, You Needn\'t', key:'F', bars:[
    'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'F6',
    'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'F6',
    'Db7', 'Db7', 'D7', 'D7', 'Eb7 E7', 'Eb7 D7', 'Db7 C7', 'B7 C7',
    'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'Gb7', 'F6', 'F6' ] },
  { id:'whisper-not', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Whisper Not', name:'Whisper Not', key:'Cm', bars:[
    'Cm7 Cm7/Bb', 'Am7b5 D7b9', 'Gm7 Gm7/F', 'Em7b5 A7b9', 'Dm7 Bm7b5', 'Em7b5 A7b9', 'Dm7 Em7', 'Fm7 G7b9',
    'Cm7 Cm7/Bb', 'Am7b5 D7b9', 'Gm7 Gm7/F', 'Em7b5 A7b9', 'Dm7 Bm7b5', 'Em7b5 A7b9', 'Dm7 Em7', 'Fm7 Bb7',
    'Am7b5', 'D7b9', 'Gm7', 'Gm7/F', 'Em7b5', 'A7b9', 'Dm7b5', 'G7b9',
    'Cm7 Cm7/Bb', 'Am7b5 D7b9', 'Gm7 Gm7/F', 'Em7b5 A7b9', 'Dm7 Bm7b5', 'Em7b5 A7b9', 'Dm7 Em7', 'Fm7 G7b9' ] },
  { id:'willow-weep-for-me', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Willow Weep for Me', name:'Willow Weep for Me', key:'G', bars:[
    'G7 C7', 'G7 C7', 'G7 G7 Am7 Bbdim7', 'G6/B Am7 Dm7 Db7', 'C7 Db7#11', 'C7 C7 Am7 D7', 'G7 C7', 'G7 D7',
    'G7 C7', 'G7 C7', 'G7 G7 Am7 Bbdim7', 'G6/B Am7 Dm7 Db7', 'C7 Db7#11', 'C7 C7 Am7 D7', 'G7 C7', 'G7',
    'Cm7', 'Gm7 G7b9', 'Cm7 Bb7', 'Ab7 G7b9', 'Cm7', 'Gm7 G7b9', 'Cm7 Bb7', 'Ab7 Ab7 Am7 D7',
    'G7 C7', 'G7 C7', 'G7 G7 Am7 Bbdim7', 'G6/B Am7 Dm7 Db7', 'C7 Db7#11', 'C7 C7 Am7 D7', 'G7 C7', 'G7 D7' ] },
  { id:'work-song', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Work Song', name:'Work Song', key:'Fm', bars:[
    'Fm6', 'Fm6', 'Fm6', 'Fm6', 'Fm6', 'Fm6', 'C7', 'C7',
    'Fm6', 'Fm6', 'Fm6', 'Fm6', 'F7', 'Bb7', 'G7 C7', 'Fm6' ] },
  { id:'yesterdays', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'Yesterdays', name:'Yesterdays', key:'Dm', bars:[
    'Dm6', 'Em7b5 A7b9', 'Dm6', 'Em7b5 A7b9', 'Dm6 DmMaj7/C#', 'Dm7/C', 'Bm7b5', 'E7',
    'A7#5', 'D9', 'G13', 'C9', 'F13', 'Bbmaj7', 'Em7b5', 'A7b9' ] },
  { id:'you-stepped-out-of-a-dream', methods:['bebop','chordtone','arpeggio','enclosure','combo','lick','parker','garland'], title:'You Stepped Out of a Dream', name:'You Stepped Out of a Dream', key:'C', bars:[
    'Cmaj7', 'Cmaj7', 'Dbmaj7', 'Dbmaj7', 'Bbm7', 'Eb7', 'Abmaj7', 'Abmaj7',
    'Gm7', 'C7', 'Fmaj7', 'Fmaj7', 'Am7', 'D7', 'Ebm7 Ab7', 'Dm7 G7',
    'Cmaj7', 'Cmaj7', 'Dbmaj7', 'Dbmaj7', 'Bbm7', 'Eb7', 'Gb7#11', 'F7',
    'Dm7b5', 'G7', 'Em7', 'A7', 'Dm7', 'G7', 'Cmaj7 A7', 'Dm7 G7' ] },
];

/* ===== 가이드북 (Gumroad 판매 PDF) =====
   method: 이 책과 짝이 되는 연습법. 연습 화면 위에 이 책 링크가 한 줄로 보여요 */
window.BOOKS=[
  { ch:1, desc:'코드톤 솔로 전에 필요한 코드톤 훈련과 리듬·멜로디·테크닉, 예제곡', method:'chordtone', name:'Chord Tone Solo', price:'11,900원', url:'https://akoguy.gumroad.com/l/Solo1', img:'https://public-files.gumroad.com/lqt0umv90u2wjwjzvp1339owigou' },
  { ch:2, desc:'기본·변형 아르페지오 훈련, 12키 패턴, 예제 솔로', method:'arpeggio', name:'Arpeggio Solo', price:'11,900원', url:'https://akoguy.gumroad.com/l/mvfvtz', img:'https://public-files.gumroad.com/dp826n4awbky4f70q3hvsrxbcb6e' },
  { ch:3, desc:'비밥 스케일과 확장형, 시작음별 12키 드릴, II-V-I 패턴, 예제곡', method:'bebop', name:'Bebop Scale Solo', price:'13,900원', url:'https://akoguy.gumroad.com/l/lfira', img:'https://public-files.gumroad.com/krnjk44toefbn9cqm2q8w44rcf16' },
  { ch:4, desc:'엔클로저 어프로치 기본 드릴과 응용, 예제 솔로', method:'enclosure', name:'Approach Solo', price:'11,900원', url:'https://akoguy.gumroad.com/l/Approach', img:'https://public-files.gumroad.com/z2kpkr5z1ymar3789w4mlkpseyzk' },
  { ch:5, t:'lick', label:'JAZZ LICK', desc:'m7·7·7alt·maj7 코드별 재즈 릭 10개를 12키로 정리한 악보', method:'lick', name:'Jazz Lick 10 - 12 keys', price:'5,900원', url:'https://akoguy.gumroad.com/l/htaglb', img:'practice/img/jazz-lick-10-cover.jpg' },
  { ch:6, t:'parker', label:'CHARLIE PARKER', desc:'찰리 파커의 코드별 릭 20개 (m7 · 7 · 7alt · maj7 · II-V)', method:'parker', name:'Charlie Parker 20 Chord Licks', price:'', url:'https://akoguy.gumroad.com/l/dxnmzo', img:'practice/img/charlie-parker-20-cover.jpg' },
  { ch:7, t:'garland', label:'RED GARLAND', desc:'레드 갈랜드가 여러 곡에서 쓴 릭 20개 (m7 · 7 · maj7 · ii–V–I · Key Center Line)', method:'garland', name:'Red Garland 20 Chord Licks', price:'', url:'https://akoguy.gumroad.com/l/nejmzd', img:'practice/img/red-garland-20-cover.jpg' }
];
