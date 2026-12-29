// ================= Sexto cuento: la amiga =================
// Una chica hace un amigo nuevo en la escuela y lo lleva a su casa. A la mañana siguiente su silla está vacía. Ella nunca miente, y nadie explica qué hay en la casa: ni la lectura, ni Sensei, ni el gato, ni las preguntas.
// No hay maestra: «sensei» es el guía del juego. La clave sigue siendo «foto»: ahí está el avance guardado. El cuento anterior está en docs/cuentos/6-foto-anterior.js
CUENTOS.foto={t:'Mi amiga',k:'ともだち',muro:1,fx:1,tierra:'#7FA57A',kgc:'#28502F',apag:['#B4C9AC','#9DB595'],una:'#C6DDBB',
 llega:['Suena una campana. Alguien nuevo llega a la escuela.','Se escribe 友, amigo. Escríbelo.'],
 trazos:['Una mano que se estira.','Alguien que se acerca.','La otra mano.','Ya la tiene.'],
 kg:()=>'友',
 // Portada: la escuela y la chica, siempre completa
 fig:f=>{pone(f,'GAKKO',22,42,76,46);pone(f,'ONNANOKO',3,24,50,37)},
 mini:()=>'TOMODACHI',
 pw:['がっこう','がくせい','いす','おんなのこ','ドア','ともだち'],sk:['#BFE3EA','#FFE08A','#F9BFA0','#8E87C2','#F6D9C6','#CFE38A'],
 ar:[[['GAKKO',8,6,84,88]],[['GAKUSEI',12,6,76,88]],[['ISU',14,8,72,84]],[['ONNANOKO',12,6,76,88]],[['DOA',14,6,72,88]],[['TOMODACHI',10,6,80,88]]],
 para:[[],[],[],[],[],[]],
 ex:[{v:'おおきい',s:'がっこう',f:6,con:'は',es:'La escuela es grande, con cortesía'},{v:'すき',s:'がっこう',f:6,es:'Me gusta la escuela, con cortesía'},{v:'たべる',s:'おかあさん',h:'しちじ',o:'ごはん',f:6,con:'は',es:'Mamá come a las siete, con cortesía'},{v:'くらい',s:'そと',f:6,con:'は',es:'Afuera está oscuro, con cortesía'},{v:'しずか',s:'いえ',f:6,con:'は',es:'La casa es tranquila, con cortesía'}],
 base:['ともだち'],
 fin:[
  {q:'¿A la chica le gusta su casa?',r:['すきじゃないです','すきです','とても すきです'],p:2,l:2,si:'Es muy tranquila.'},
  {q:'¿Quién dice: «Preparemos la comida»?',r:['がくせい','おんなのこ','おかあさん'],p:3,l:6,si:'Qué amable.'},
  {q:'La chica cierra la puerta. ¿Dónde está ella?',r:['そと に います','いえ に います','がっこう に います'],p:4,l:5,si:'Ahí se queda.'},
  {jp:'ごぜん しちじ はん です 。いぬ は にわ が すきです',r:['Son las siete y media de la mañana. Al perro le gusta el jardín','Son las siete de la mañana. El perro no está en el jardín','Son las siete y media de la tarde. Al perro le gusta la casa'],pi:'«ごぜん» es de la mañana. «はん», y media. Lo que le gusta lleva «が».',si:'Es la mejor hora.'},
  {jp:'ねこ は ねません 。へや が くらいです から',r:['El gato no duerme, porque el cuarto está oscuro','El gato duerme, porque el cuarto está oscuro','El gato no duerme, porque el cuarto es grande'],pi:'«から» va al final de la razón.',si:'Alguien tiene que vigilar.'}],
 pts:[
 {t:'Las ocho',
  amb:{cama:{n:'pajaros',v:0.04,ci:0.15,cf:4.9},pausa:{1:2.4},ev:[{l:0,n:'timbre-escuela',v:0.044,d:0.1,fin:1}]},
  s:[['がっこう','がくせい'],,['きれい','とても'],['あたらしい'],['ごぜん','はちじ'],['おんなのこ'],['なる','ましょう']],re:[
  {v:'あける',s:'おかあさん',o:'まど',f:6,con:'は',es:'Mamá abre la ventana, con cortesía'}],b:[
  {v:'いる',s:'がくせい',d:'がっこう',f:6,es:'En la escuela hay un estudiante, con cortesía',n:0},
  {v:'おおきい',s:'がっこう',f:6,con:'は',es:'La escuela es grande, con cortesía',n:0,ini:['«おおきい» ya quiere decir «es grande». Con «です» detrás dice lo mismo, pero más formal: おおきいです.','Toca la palabra y elige «Cortés».']},
  {v:'きれい',s:'がっこう',a:'とても',f:6,con:'は',es:'La escuela es muy bonita, con cortesía',n:0},
  {v:'くる',s:'がくせい',d:'がっこう',md:{がくせい:{a:'あたらしい'}},f:6,es:'Un estudiante nuevo viene a la escuela, con cortesía',n:0,dice:['Neko','Huele a zapatos nuevos.']},
  {sal:['ごぜん','はちじ','です'],es:'Son las ocho de la mañana',n:0},
  {v:'みる',s:'おんなのこ',o:'がくせい',f:6,es:'Una chica mira al estudiante, con cortesía',n:0},
  {sal:['ともだち','に','なる','ましょう'],f:24,es:'Seamos amigos',n:0,ini:['«に なる» dice en qué se convierte alguien. ともだちに なる: hacerse amigo.']}],
  pr:['ごぜん はちじ です 。あたらしい がくせい が がっこう に きます|Son las ocho de la mañana. Un estudiante nuevo llega a la escuela','がっこう は おおきいです 。とても きれいです|La escuela es grande. Es muy bonita','がくせい は ひとり です|El estudiante está solo','おんなのこ が がくせい を みます|Una chica mira al estudiante','—おはよう 。ともだち に なりましょう|Buenos días. Seamos amigos','—はい|Sí'],
  qs:[
  {q:'¿Cómo es la escuela?',r:['おおきいです','ちいさいです','さむいです'],l:1,si:'Tiene muchas ventanas.'},
  {q:'¿Quién llega a la escuela?',r:['あたらしい がくせい','おかあさん','ねこ'],l:0,si:'Es su primer día.'},
  {q:'¿Quién mira al estudiante?',r:['おんなのこ','みんな','おにいさん'],l:3,si:'Es la primera que le habla.'}]},
 {t:'Las cuatro',
  amb:{cama:{n:'viento-bosque',v:0.14,ci:0.15,cf:8.15}},
  s:[['ごご','よじ'],,,['すき']],re:[
  {v:'おおきい',s:'いえ',f:7,con:'は',es:'La casa no es grande, con cortesía'}],b:[
  {sal:['ごご','よじ','です'],es:'Son las cuatro de la tarde',n:0},
  {v:'かえる',s:'みんな',d:'いえ',f:6,con:'は',es:'Todos vuelven a casa, con cortesía',n:0},
  {v:'かえる',s:'おんなのこ',f:7,con:'は',es:'La chica no vuelve, con cortesía',n:0},
  {v:'すき',s:'がっこう',f:6,es:'Me gusta la escuela, con cortesía',n:0,ini:['Lo que te gusta lleva «が», y al final va «すきです»: がっこうが すきです, me gusta la escuela.']},
  {v:'すき',s:'ねこ',f:6,es:'Me gusta el gato, con cortesía',n:0,dice:['Neko','Lógico.']},
  {v:'みる',s:'がくせい',o:'おんなのこ',f:6,con:'は',es:'El estudiante mira a la chica, con cortesía',n:0},
  {sal:['いえ','に','かえる','か'],f:6,es:'¿Vuelves a casa?',n:0}],
  pr:['ごご よじ です 。みんな は いえ に かえります|Son las cuatro de la tarde. Todos vuelven a casa','おんなのこ は かえりません|La chica no vuelve','がくせい は おんなのこ を みます|El estudiante mira a la chica','—いえ に かえりますか|¿Vuelves a casa?','—いいえ 。がっこう が すきです|No. Me gusta la escuela'],
  qs:[
  {q:'Son las cuatro. ¿Qué hacen todos?',r:['いえ に かえります','がっこう に きます','ごはん を たべます'],l:0,si:'Suena la campana.'},
  {q:'¿Quién no vuelve a casa?',r:['おんなのこ','おかあさん','みんな'],l:1,si:'Se queda un rato más.'},
  {q:'¿Qué le gusta a la chica?',r:['がっこう','いえ','ねこ'],l:4,si:'Siempre hay alguien.'}]},
 {t:'Las cuatro y media',
  amb:{cama:{n:'reloj',v:0.036,ci:0.35,cf:4.364},calla:{4:600},pausa:{4:1}},
  s:[['はん'],,,,['どうして'],['しずか']],re:[
  {v:'すき',s:'にわ',f:6,es:'Me gusta el jardín, con cortesía'}],b:[
  {sal:['ごご','よじ','はん','です'],es:'Son las cuatro y media de la tarde',n:0},
  {sal:['がくせい','と','おんなのこ','は','がっこう','に','いる'],f:6,es:'El estudiante y la chica están en la escuela, con cortesía',n:0,ini:['«と» también une dos nombres, como «y»: がくせいと おんなのこ.']},
  {v:'すき',s:'いえ',con:'も',tb:1,f:6,ka:1,es:'¿También te gusta tu casa?, con cortesía',n:0},
  {v:'すき',s:'いえ',f:7,con:'は',es:'No me gusta la casa, con cortesía',n:0},
  {sal:['どうして','です','か'],es:'¿Por qué?',n:0,ini:['«どうして» pregunta por qué.']},
  {v:'しずか',s:'いえ',a:'とても',f:6,con:'は',kara:1,antes:'どうして ですか|¿Por qué?',es:'Porque la casa es muy tranquila, con cortesía',n:0,ini:['La respuesta termina en «から», porque.','En español va delante; en japonés, al final: しずかですから.']}],
  pr:['ごご よじ はん です 。がくせい と おんなのこ は がっこう に います|Son las cuatro y media de la tarde. El estudiante y la chica están en la escuela','—いえ も すきですか|¿También te gusta tu casa?','—いいえ 。すきじゃないです|No. No me gusta','—どうして ですか|¿Por qué?','—とても しずかです から|Porque es muy tranquila'],
  qs:[
  {q:'¿Dónde están los dos?',r:['がっこう に います','いえ に います','にわ に います'],l:0,si:'No queda nadie más.'},
  {q:'¿Le gusta su casa?',r:['すきじゃないです','すきです','とても すきです'],l:2,si:'Lo dijo enseguida.'},
  {q:'¿Cómo es su casa?',r:['しずかです','おおきいです','ちいさいです'],l:4,si:'No se oye nada.'}]},
 {t:'Las seis y media',
  amb:{cama:{n:'grillos-noche',v:0.176,ci:0.15,cf:11.01},pausa:{4:0.8,5:0.9,6:0.8,7:0.7}},
  s:[['ろくじ'],['くらい'],,['しちじ']],re:[
  {v:'いく',d:'いえ',he:1,sin:1,f:24,es:'Vamos a la casa'}],b:[
  {sal:['ごご','ろくじ','はん','です'],es:'Son las seis y media de la tarde',n:0},
  {v:'くらい',s:'そと',f:6,con:'は',es:'Afuera está oscuro, con cortesía',n:0},
  {v:'しずか',s:'がっこう',f:6,con:'は',es:'La escuela está tranquila, con cortesía',n:0},
  {v:'たべる',s:'おかあさん',h:'しちじ',o:'ごはん',f:6,con:'は',es:'Mamá come a las siete, con cortesía',n:0,ini:['La hora en que pasa algo lleva «に»: しちじに, a las siete.','Para decir qué hora es, no lleva «に»: しちじです, son las siete.']},
  {sal:['どうして','かえる','か'],f:7,es:'¿Por qué no vuelves?',n:0},
  {v:'ある',s:'ごはん',d:'いえ',f:7,kara:1,antes:'どうして かえりませんか|¿Por qué no vuelves?',es:'Porque en la casa no hay comida, con cortesía',n:0},
  {v:'たべる',s:'おかあさん',o:'ごはん',a:'きのう',f:9,con:'は',es:'Mamá no comió ayer, con cortesía',n:0,dice:['Neko','Pobre. Yo como dos veces.']},
  {v:'つくる',o:'ごはん',sin:1,f:24,es:'Preparemos la comida',n:0}],
  pr:['ごご ろくじ はん です 。そと は くらいです 。がっこう は しずかです|Son las seis y media de la tarde. Afuera está oscuro. La escuela está tranquila','—おかあさん は いえ に いますか|¿Tu mamá está en casa?','—はい 。おかあさん は しちじ に ごはん を たべます|Sí. Mamá come a las siete','—どうして かえりませんか|¿Por qué no vuelves?','—いえ に ごはん が ありません から|Porque en casa no hay comida','_おかあさん は きのう ごはん を たべませんでした|Mamá no comió ayer','—いえ へ いきましょう 。ごはん を つくりましょう|Vamos a tu casa. Preparemos la comida','—はい|Sí'],
  qs:[
  {q:'¿A qué hora come la mamá?',r:['しちじ に たべます','よじ に たべます','はちじ に たべます'],l:2,si:'Siempre a la misma hora.'},
  {q:'¿Por qué no vuelve la chica?',r:['ごはん が ありません から','いえ が くらいです から','おかあさん が いません から'],l:4,si:'Habrá que cocinar.'},
  {q:'¿Qué hizo la mamá ayer?',r:['たべませんでした','たべました','ねました'],l:5,si:'Ni un bocado.'}]},
 {t:'Las siete',
  amb:{cama:{n:'grillos-noche',v:0.176,ci:0.15,cf:11.01},calla:{2:600},pausa:{3:1.5,4:1.8,5:0.8,6:2},ev:[{l:2,n:'puerta-abre',v:0.095,d:0.05,fin:1},{l:5,n:'pisada1',v:0.085,d:0.1,fin:1},{l:5,n:'pisada2',v:0.074,d:0.55,fin:1},{l:5,n:'pisada3',v:0.058,d:1.0,fin:1},{l:5,n:'pisada1',v:0.043,d:1.45,fin:1},{l:6,n:'puerta',v:0.106,d:0.05,fin:1}]},
  s:[,,,,,['はいる']],re:[
  {v:'くらい',s:'いえ',f:7,con:'は',es:'La casa no está oscura, con cortesía'}],b:[
  {v:'いく',s:'がくせい',h:'しちじ',d:'いえ',he:1,po:{いえ:'おんなのこ'},f:6,con:'は',es:'El estudiante va a la casa de la chica a las siete, con cortesía',n:0},
  {sal:['きれい','いえ','です'],es:'Es una casa bonita',n:0,ini:['Delante de un nombre, «きれい» y «しずか» llevan «な»: きれいな いえ, una casa bonita. Sale sola.']},
  {v:'あける',s:'おんなのこ',o:'ドア',f:6,con:'は',es:'La chica abre la puerta, con cortesía',n:0},
  {sal:['おかあさん','ともだち','が','くる'],f:8,es:'Mamá, vino un amigo',n:0},
  {v:'こたえる',s:'だれも',f:7,es:'Nadie contesta, con cortesía',n:0},
  {v:'はいる',s:'がくせい',d:'いえ',f:6,con:'は',es:'El estudiante entra en la casa, con cortesía',n:0},
  {v:'いる',s:'おんなのこ',d:'そと',f:6,con:'は',es:'La chica está afuera, con cortesía',n:0},
  {v:'しめる',s:'おんなのこ',o:'ドア',f:6,con:'は',es:'La chica cierra la puerta, con cortesía',n:0}],
  pr:['ごご しちじ に がくせい は おんなのこ の いえ へ いきます|A las siete de la tarde, el estudiante va a la casa de la chica','きれいな いえ です 。とても しずかです|Es una casa bonita. Es muy tranquila','おんなのこ は ドア を あけます|La chica abre la puerta','—おかあさん 、ともだち が きました|Mamá, vino un amigo','だれも こたえません|Nadie contesta','がくせい は いえ に はいります 。おんなのこ は そと に います|El estudiante entra en la casa. La chica está afuera','おんなのこ は ドア を しめます|La chica cierra la puerta'],
  qs:[
  {q:'¿Cómo es la casa de la chica?',r:['きれいです','くらいです','さむいです'],l:1,si:'Todo está en su lugar.'},
  {q:'¿Quién le contesta a la chica?',r:['だれも こたえません','おかあさん が こたえます','がくせい が こたえます'],l:4,si:'Ni un ruido.'},
  {q:'¿Quién entra en la casa?',r:['がくせい が はいります','おんなのこ が はいります','みんな が はいります'],l:5,si:'Dejó los zapatos en la entrada.'}]},
 {t:'Las ocho',
  amb:{cama:{n:'pajaros',v:0.04,ci:0.15,cf:4.9},calla:{1:600},pausa:{0:1.6,1:2.4,2:1.6,4:1},ev:[{l:0,n:'timbre-escuela',v:0.044,d:0.1,fin:1}]},
  s:[],re:[
  {sal:['ごぜん','しちじ','はん','です'],es:'Son las siete y media de la mañana'}],b:[
  {sal:['しずか','がっこう','です'],es:'Es una escuela tranquila',n:0},
  {v:'くる',s:'みんな',d:'がっこう',f:6,con:'は',es:'Todos vienen a la escuela, con cortesía',n:0},
  {sal:['きのう','の','がくせい','の','いす','に','だれも','いる'],f:7,es:'En la silla del estudiante de ayer no hay nadie, con cortesía',n:0},
  {v:'みる',s:'おんなのこ',o:'がくせい',md:{がくせい:{a:'あたらしい'}},f:6,con:'は',es:'La chica mira al estudiante nuevo, con cortesía',n:0,dice:['Neko','Otra vez huele a zapatos nuevos.']},
  {v:'はいる',s:'がくせい',d:'がっこう',f:6,es:'Un estudiante entra en la escuela, con cortesía',n:0},
  {sal:['おはよう','ともだち','に','なる','ましょう'],f:24,es:'Buenos días. Seamos amigos',n:0}],
  pr:['ごぜん はちじ です 。みんな は がっこう に きます|Son las ocho de la mañana. Todos llegan a la escuela','きのう の がくせい の いす に だれも いません|En la silla del estudiante de ayer no hay nadie','あたらしい がくせい が がっこう に きます|Un estudiante nuevo llega a la escuela','おんなのこ が がくせい を みます|Una chica mira al estudiante','—おはよう 。ともだち に なりましょう|Buenos días. Seamos amigos'],
  qs:[
  {q:'¿Quién está en la silla del estudiante de ayer?',r:['だれも いません','おんなのこ','あたらしい がくせい'],l:1,si:'Es temprano.'},
  {q:'¿Quién llega a la escuela?',r:['あたらしい がくせい','おかあさん','きのう の がくせい'],l:2,si:'Es su primer día.'},
  {q:'¿Qué dice la chica?',r:['ともだち に なりましょう','いえ に かえりましょう','ごはん を たべましょう'],l:4,si:'Es muy simpática.'}]}]};
