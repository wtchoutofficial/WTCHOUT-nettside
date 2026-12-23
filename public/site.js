{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// every release, newest first: title | year | with | Spotify address (empty: a Spotify search until the address is filled in) | cover | two colours from the cover, for the ring | Apple Music | Deezer
const releases=`DO IT|2026||track/2S2sQs1QlLXTKnj9VNynxh|do-it|e8812a f6e8cc|6785588253?i=6785588256|album/1016551271
Let This One Ride|2025||album/0irXEbfuKhakNSeSZb5WJd|let-this-one-ride|ffb04a e8622c|1830844538?i=1830844539|album/798420021
Shattered Mirror|2025||album/6brN48uPprH6Dqj8K7JerJ|shattered-mirror|ffc45e ff7a4a|1821061877?i=1821061878|album/773674081
ELSK|2025||track/7k6nrlQrQzPMA13mPYIIUj|elsk|7f9bff 1f5fd6|1803009598?i=1803009599|album/729543131
Delusional|2025||album/1BdrV5ztPjKy8e7VrtHAWD|delusional|ff5a5f ffa79e|1811773297?i=1811773300|album/750113351
VETLE|2025||album/4PO1osEvU1W88qO1NlOmE3|vetle|e0924e ffdcae|1801072382?i=1801072383|album/724703831
Crazy|2025||album/3eWqObtuz1TVRFYkNMyEOf|crazy|ea2f4b 62a8ff|1784964900?i=1784964901|album/682798361
Right Here|2025||album/09ktQESm9FTTDC5qTWfp69|right-here|d08d5c 5f97a6|1784634186?i=1784634187|album/682004221
MINO|2025|SAALE|album/03vGHML0wtMbqL5dPlJoCT|mino|ff7a55 5f58d0|1783763698?i=1783763699|album/680751821
Bringing me joy|2024||album/3JDZoJknCKSjnYnvAJC1OK|bringing-me-joy|ea2a3c 3f9a55|1760867152?i=1760867154|album/624240681
Mwaki|2024|Berlux|album/2O0TkLMch4Vqe1zQVJNFtj|mwaki|ff8420 ffd53c|1756928256?i=1756928258|album/614281812
That feeling|2024||album/68z0MQSjBPrwi5Y6ri7MlV|that-feeling|d6c23e 8a9a2e|1749811489?i=1749811490|album/595664232
Deepest Red|2023|||deepest-red|4f8fb0 e89060|1698615467?i=1698615473|album/472281055
Music Is My God|2023|||music-is-my-god|d98a78 7f9fd0|1691692248?i=1691692249|album/454043645
Guard Down|2023|||guard-down|ff9c80 f0c8b0|1688642450?i=1688642782|album/446183645
Who Am I To You|2023||album/1e2VuH9s8YNVnFlusy6ks9|who-am-i-to-you|ff6f2a ffbe62|6788160041?i=6788160046|album/1022981271
You Thought I’d Notice|2022||album/6D11IkZEf15IZ6h3DONncs|you-thought-id-notice|2a6bff ff6a3a|6788147942?i=6788147943|album/1022911961
Dance|2022|Daniella|album/01EZgwVFlkV4ROvyfmn8Zt|dance|ffb36c ff4f78|1633156579?i=1633156580|album/333337307
Dreaming|2022|Mark Pettitt|album/1DoB3vsFSt1q8nvHniC9H0|dreaming|ff7a1e ffb63e|1615456622?i=1615456623|album/304719797
Burn Out (WTCHOUT Remix)|2022|WATEVA|track/3vjlZ8oTWyVCEHdKh1PKzQ|burn-out|6f93b8 d0a67c|1880725256?i=1880725276|track/3871829311
Money|2022||album/5HJn2FdmxppXHCm8NzCIcq|money|98e0a8 3cbf96|1599289831?i=1599289832|album/278780952
Boathouse|2021|Crackeli||boathouse|ff3a1c ffa850|1568396007?i=1568396009|
Superman|2021|Hinsley, Faber Drive, Ashtøn Chase|album/7j0oVwxtgA6zAV4Xg9VXHx|superman|ff1a2c ff5a4c|6788187550?i=6788187551|album/1023188701
Fall Apart|2021|Anikdote, Shiah Maisel|album/5KGakTE3Xaa4mgdJcxXsCf|fall-apart|3566ff 84b8ff|1621143241?i=1621143242|album/313768517
Times We Shared|2020|||times-we-shared|e88c5c 7a9fbc|1569165543?i=1569165937|album/232586672
Wrong For Me|2020|CRÜPO|album/57k9KV8346VMjQPw9L2vYP|wrong-for-me|f4b2e6 ac98ff|1701656884?i=1701656886|album/474225205
Shadows|2020|ROY KNOX, Svniivan|album/76tuiusYa4QsOXks1XyZ50|shadows|ff343c ff8a80|1869066923?i=1869066924|album/903964102
Tell Me|2019|Jewels|album/5Yo19y29okf6K0Mx0z8hXu|tell-me|1ccbe6 ff4a5e|1746705070?i=1746705071|album/587529642`.split('\n').map(r=>r.split('|'));
// one song at a time: the title starts level with the top of its cover and stays beside it all the way past
const icons={"spotify": "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z", "apple": "M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z", "soundcloud": "M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z", "beatport": "M21.429 17.055a7.114 7.114 0 0 1-.794 3.246 6.917 6.917 0 0 1-2.181 2.492 6.698 6.698 0 0 1-3.063 1.163 6.653 6.653 0 0 1-3.239-.434 6.796 6.796 0 0 1-2.668-1.932 7.03 7.03 0 0 1-1.481-2.983 7.124 7.124 0 0 1 .049-3.345 7.015 7.015 0 0 1 1.566-2.937l-4.626 4.73-2.421-2.479 5.201-5.265a3.791 3.791 0 0 0 1.066-2.675V0h3.41v6.613a7.172 7.172 0 0 1-.519 2.794 7.02 7.02 0 0 1-1.559 2.353l-.153.156a6.768 6.768 0 0 1 3.49-1.725 6.687 6.687 0 0 1 3.845.5 6.873 6.873 0 0 1 2.959 2.564 7.118 7.118 0 0 1 1.118 3.8Zm-3.089 0a3.89 3.89 0 0 0-.611-2.133 3.752 3.752 0 0 0-1.666-1.424 3.65 3.65 0 0 0-2.158-.233 3.704 3.704 0 0 0-1.92 1.037 3.852 3.852 0 0 0-1.031 1.955 3.908 3.908 0 0 0 .205 2.213c.282.7.76 1.299 1.374 1.721a3.672 3.672 0 0 0 2.076.647 3.637 3.637 0 0 0 2.635-1.096c.347-.351.622-.77.81-1.231.188-.461.285-.956.286-1.456Z", "instagram": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "youtube": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z", "facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "deezer": "M1 17h4v3H1zM7 17h4v3H7zM7 12.5h4v3H7zM13 17h4v3h-4zM13 12.5h4v3h-4zM13 8h4v3h-4zM19 17h4v3h-4zM19 12.5h4v3h-4zM19 8h4v3h-4zM19 3.5h4v3h-4z", "mail": "M1 4h22v16H1zM3.4 6 12 13l8.6-7zM3 8.3V18h18V8.3l-9 7.3z", "book": "M6 1h2v3h8V1h2v3h5v19H1V4h5zM3 10v11h18V10z"};
const artist='https://open.spotify.com/artist/6DeWCj9W2OMshT5sdCJnqa',row=([k,name,sub,url])=>`<li><a href="${url}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${icons[k]}"/></svg><span>${name}<small>${sub}</small></span><svg class="go" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 12 12 2M4 2h8v8"/></svg></a></li>`;
$('#covers').innerHTML=releases.map(([t,y,w,,c],i)=>`<article><a href="#${c}"><img src="covers/${c}.jpg" alt="" width="1100" height="1100"${i>1?' loading="lazy"':''}><div><h3>${t.replace(/ \((.+)\)/,'<small>$1</small>')}${w?`<small>with ${w}</small>`:''}</h3><p>+ Listen<i>${y}</i></p></div></a></article>`).join('');
// the page to put in a bio: everything in one place, warm for listening, cold for following
const n0=releases[0];
$('#latest').innerHTML=`<a href="#${n0[4]}"><img src="covers/${n0[4]}.jpg" alt="" width="1100" height="1100"><span>${n0[0]}<small>Out now</small></span></a>`;
$('#listen').innerHTML=[['spotify','Spotify','WTCHOUT',artist],['apple','Apple Music','WTCHOUT','https://music.apple.com/no/artist/wtchout/1474091682'],['soundcloud','SoundCloud','@wtchoutmusic','https://soundcloud.com/wtchoutmusic'],['beatport','Beatport','DJ charts and downloads','https://www.beatport.com/artist/wtchout/819182']].map(row).join('');
$('#follow').innerHTML=[['instagram','Instagram','@wtchout.no','https://www.instagram.com/wtchout.no'],['tiktok','TikTok','@wtchout','https://www.tiktok.com/@wtchout'],['youtube','YouTube','@wtchoutmusic','https://www.youtube.com/@wtchoutmusic'],['facebook','Facebook','wtchoutmusic','https://www.facebook.com/wtchoutmusic'],['book','Booking/contact','Festivals, clubs and private events','#booking']].map(row).join('');
$('#mark').textContent='WTCHOUT';
// a page for each song (#do-it, #elsk …): its cover, and where to hear it
function song(i){const[t,y,w,l,c,k,a,d]=releases[i],[,,,,nc]=releases[(i+1)%releases.length],nt=releases[(i+1)%releases.length][0],h=t.replace(/ \((.+)\)/,'<small>$1</small>');
 $('#song').style.setProperty('--tint','#'+k.split(' ')[0]);
 $('#song').innerHTML=`<img src="covers/${c}.jpg" alt="Cover of ${t}" width="1100" height="1100"><div><h2>${h}${w?`<small>with ${w}</small>`:''}<small class="y">${y}</small></h2><ul class="rows">${[['spotify','Spotify',l?'Stream':'Artist page',l?'https://open.spotify.com/'+l:artist],['apple','Apple Music','Stream','https://music.apple.com/no/album/'+a],d&&['deezer','Deezer','Stream','https://www.deezer.com/'+d]].filter(Boolean).map(row).join('')}</ul><p><a href="#music">All music</a><a href="#${nc}">Next: ${nt}</a></p></div>`}
// photos, each filling the page: file | name | width height | how far down the photo to look when it arrives and when it leaves (0 top, 1 bottom) | sideways focus on a narrow screen | two colours for the ring
const shots=`decks|On the decks|1126 2000|0 .7|50|f2f1ef 9fa3b0
moments-7|Moldejazz|1200 1881|.15 .75|50|ff4a5a b9c8e0
moments-2|Hustadvika|900 1200|.2 1|50|ffb26a 7f93b5
moments-10|Studio|1200 1600|.2 .7|38|b9a0ff ff9a5a
moments-4|Amsterdam|900 1200|.25 .8|42|d8c94a ffa64a
moments-1|Fanboy|900 1200|.3 .7|50|ff3a4a cfe0a0`.split('\n').map(r=>r.split('|'));
$('#shots').innerHTML=shots.map(([f,c,d,,x],i)=>{const[w,h]=d.split(' ');return`<figure><div><img src="img/${f}.jpg" alt="" width="${w}" height="${h}" style="--r:${h/w};--x:${x}%"${i>1?' loading="lazy"':''}><figcaption>${c}</figcaption></div></figure>`}).join('');

// one view at a time, named in the address (#music, #photos …)
const views=['home','music','photos','info','booking','links','song'],slugs=releases.map(r=>r[4]);let now=-1;
function show(){const h=location.hash.slice(1),old=document.body.dataset.view;now=slugs.indexOf(h);if(now>=0)song(now);
 const v=now>=0?'song':views.includes(h)&&h!=='song'?h:'home';document.body.dataset.view=v;document.title=now>=0?releases[now][0]+' – WTCHOUT':'WTCHOUT — Norwegian house & rave';
 for(const x of views){const s=$('#v-'+x);s.classList.toggle('on',x===v);if(x===v&&!(v==='music'&&old==='song'))s.scrollTop=0} // back from a song: the list is where you left it
 $$('nav a').forEach(a=>{const on=a.hash==='#'+(v==='song'?'music':v);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});}
const ring=$('#ring'),light=$('#light');
const size=()=>ring.style.setProperty('--shrink',(ring.offsetWidth/118).toFixed(2));
size();addEventListener('resize',size);addEventListener('hashchange',show);show();
// on Music and Photos the ring takes its light from what you are looking at; everywhere else it has its own colours
const two=t=>t.split(' ').map(h=>{const c=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)),m=Math.max(...c);return c.map(x=>x/m)});
const songs=$$('.covers article'),tints=releases.map(r=>two(r[5])),photos=$('#v-photos'),frames=$$('#shots figure'),glow=shots.map(s=>two(s[5])),look=shots.map(s=>s[3].split(' ').map(Number));
const info=$('#v-info'),parts=$$('#v-info article'),moods=parts.map(a=>a.dataset.ring&&two(a.dataset.ring));
// both lines follow the list of releases; Powfu is written in by hand, since that song is no longer out
$('#count').textContent=releases.length;$('#with').textContent='Powfu, '+[...new Set(releases.flatMap(r=>r[2].split(', ')).filter(Boolean))].join(', ');
const still=matchMedia('(prefers-reduced-motion:reduce)');
function tint(){const v=document.body.dataset.view;let best=-1,d=1e9;
 if(v==='music')songs.forEach((a,i)=>{const r=a.querySelector('img').getBoundingClientRect(),y=Math.abs(r.top+r.height/2-innerHeight*.47);if(y<d){d=y;best=i}});
 if(v==='photos')frames.forEach((f,i)=>{if(f.getBoundingClientRect().top<innerHeight*.45)best=i});
 if(v==='info'){best=0;parts.forEach((a,i)=>{if(a.getBoundingClientRect().top<innerHeight*.5)best=i});parts.forEach((a,i)=>a.classList.toggle('on',i===best))}
 if(v==='song')best=now;if(v==='links')best=$('#follow').getBoundingClientRect().top<innerHeight*.62?1:0;
 window.ringTint=({photos:glow,music:tints,song:tints,info:moods,links:[two('ffa21e ff5a1e'),two('4a5cff b4c6ff')]}[v]||[])[best]||null}
// a tall photo drifts through the frame from the moment it slides in until the next one has covered it
function pan(){const H=photos.clientHeight;frames.forEach((f,i)=>{const top=f.offsetTop-photos.scrollTop,h=f.offsetHeight;if(top>H||top+h<0)return;
 const p=still.matches?.4:Math.min(1,Math.max(0,(H-top)/h)),m=f.querySelector('img'),[a,b]=look[i],over=m.offsetHeight-H;
 m.nextElementSibling.style.opacity=Math.min(1,Math.max(0,1.1-top/H*11)).toFixed(3); // the name comes in once the photo is in place, never through the menu
 m.style.transform=`translateY(${(-over*(a+(b-a)*p)).toFixed(1)}px) scale(${still.matches?1:(1.08-.08*p).toFixed(4)})`})}
for(const v of[$('#v-music'),info,$('#v-links')])v.addEventListener('scroll',tint,{passive:true});photos.addEventListener('scroll',()=>{pan();tint()},{passive:true});
for(const e of['resize','hashchange'])addEventListener(e,()=>{pan();tint()});pan();tint();
addEventListener('keydown',e=>{if(e.key==='Escape')location.hash='home'});
addEventListener('hashchange',()=>{({'#photos':photos,'#info':info}[location.hash])?.focus({preventScroll:true})});

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Play: one whole track. The ring follows its arc: the light reaches further out as the track builds, most when the bass comes in, and sways with it.
const END=103; // seconds; the track fades to silence after this, then starts over
let ctx,an,lo,gain,wave,on=false,busy=false,avg=0,sway=0,lvl=0,bass=0,mix=0,idle;const btn=$('#play');
btn.onclick=async()=>{if(busy)return;busy=true;try{
 if(!ctx){btn.classList.add('wait');ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.resume();const d=await(await fetch('track.mp3')).arrayBuffer(),buf=await new Promise((r,j)=>ctx.decodeAudioData(d,r,j));
  const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;s.loopEnd=Math.min(END,buf.duration);an=ctx.createAnalyser();an.fftSize=2048;lo=ctx.createAnalyser();lo.fftSize=2048;const lp=ctx.createBiquadFilter();lp.frequency.value=100;s.connect(lp).connect(lo);gain=ctx.createGain();gain.gain.value=0;s.connect(an).connect(gain).connect(ctx.destination);wave=new Uint8Array(2048);s.start();if(!calm)requestAnimationFrame(beat)}
 on=!on&&document.body.dataset.view==='home';clearTimeout(idle);if(on)ctx.resume();else idle=setTimeout(()=>ctx.suspend(),900); // pause keeps the place in the track
 gain.gain.setTargetAtTime(on?.9:0,ctx.currentTime,.2);face()}catch(e){ctx=null;on=false;face()}busy=false};
// the track belongs to the start page: leaving it pauses, and Play there picks up where it stopped
addEventListener('hashchange',()=>{if(!on||!ctx||document.body.dataset.view==='home')return;on=false;clearTimeout(idle);idle=setTimeout(()=>ctx.suspend(),900);gain.gain.setTargetAtTime(0,ctx.currentTime,.2);face()});
function face(){btn.classList.remove('wait');btn.classList.toggle('on',on);btn.lastChild.textContent=on?'Pause':'Play'}
let was=0;
function beat(now){requestAnimationFrame(beat);const dt=Math.min(.1,(now-was)/1000)||.016;was=now;const to=(x,y,sec)=>x+(y-x)*(1-Math.exp(-dt/sec));
 const rms=a=>{a.getByteTimeDomainData(wave);let e=0;for(const w of wave)e+=((w-128)/128)**2;return Math.sqrt(e/wave.length)};
 const low=Math.min(1,rms(lo)/.3);lvl=to(lvl,Math.min(1,rms(an)/.42),1.4);bass=to(bass,low,low>bass?.35:1.2);
 avg=to(avg,low,.6);sway=to(sway,low-avg,.09);mix=to(mix,on?1:0,.9);
 // the ring keeps its size and light; silk.js lets the music reach out from it towards the edges
 window.ringSound={reach:mix*Math.min(1,.4*lvl+.6*bass),sway:mix*sway};
 light.style.transform=mix>.003?`scale(${(1+mix*(.03*bass+.05*sway)).toFixed(4)})`:''}

$('#copy').onclick=async()=>{const b=$('#copy');try{await navigator.clipboard.writeText('wtchoutmusic@gmail.com');b.classList.add('done');$('#copied').textContent='Copied'}
 catch{getSelection().selectAllChildren($('#mail'));$('#copied').textContent='Address selected'} // copying is blocked: leave the address marked, ready to copy
 setTimeout(()=>{b.classList.remove('done');$('#copied').textContent=''},1800)};
}
