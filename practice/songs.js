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
