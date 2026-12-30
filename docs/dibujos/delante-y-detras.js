// Las criaturas de まえ (delante) y うしろ (detrás), en el juego hasta el 30 dic 2026.
// Salieron a pedido del dueño: eran la misma mujer de frente y de espaldas, y se leían como «mujer» o «niña». Ahora son stickers con su kanji (SINCARA, en nucleo.js).
// Para volver a usarlas: las dos funciones y sus medidas a src/js/arte-comedor.js (usan sus ayudas: cuer, form, ojo…), 'MAE' y 'USHIRO' en KIN, las frases en VIDA (cuento.js) y el saludo en awake() (motor.js).
art.MAE=()=>cuer(AZ)+form('M-60,-196C-74,-160 -70,-120 -58,-104C-46,-112 -44,-126 -44,-140H44C44,-126 46,-112 58,-104C70,-120 74,-160 60,-196Z',...NE)+form('M-50,-188C-52,-228 -28,-244 0,-244C28,-244 52,-228 50,-188C48,-154 26,-138 0,-138C-26,-138 -48,-154 -50,-188Z',...PIEL)+form('M-58,-180C-68,-240 -36,-262 0,-262C36,-262 68,-240 58,-180C52,-202 44,-216 34,-222C12,-210 -16,-210 -36,-222C-46,-214 -54,-200 -58,-180Z',...NE,{dx:-4,dy:-4})+ojo(-21,-190,16,17,2,1,{c:PIEL[0],lid:.1})+ojo(21,-190,16,17,-2,1,{c:PIEL[0],lid:.1})+mouth('M-24,-166C-8,-160 8,-160 24,-166C20,-150 -18,-150 -24,-166Z',dts([-10,10],-166,.4))+brazo('M-42,-126C-80,-120 -76,-76 -30,-84',-24,-84,PIEL,1,10,.72)+brazo('M42,-126C80,-120 76,-76 30,-84',24,-84,PIEL,-1,10,.72)+ofuda('前',0,-66,30,38,3);
art.USHIRO=()=>cuer(AZ)+L('M0,-134V-40',4.6,AZ[1])+brazo('M-42,-126C-78,-122 -82,-92 -72,-76',-71,-70,PIEL,1,10,.72)+brazo('M42,-126C78,-122 82,-92 72,-76',71,-70,PIEL,-1,10,.72)+form('M-62,-190C-74,-242 -38,-264 0,-264C38,-264 74,-242 62,-190C74,-150 70,-116 56,-102C34,-92 -34,-92 -56,-102C-70,-116 -74,-150 -62,-190Z',...NE)+T(-40,-226,-24,-248,4,-250,6,NE[2])+mouth('M-46,-188C-24,-204 24,-204 46,-188C42,-146 20,-134 0,-134C-22,-134 -42,-148 -46,-188Z',dts([-28,-9,10,28],-194,.62)+dts([-18,0,18],-138,.56,0))+piv(6,-146,'tail',leng(8,-152,.95,-10))+L('M-60,-124C-84,-110 -96,-122 -100,-140M60,-124C84,-110 96,-122 100,-140',12)+L('M-60,-124C-84,-110 -96,-122 -100,-140M60,-124C84,-110 96,-122 100,-140',5,NE[2])+ofuda('後',0,-66,30,38,-3);
Object.assign(VBC,{MAE:'-84 -276 167 295',USHIRO:'-114 -278 228 297'});
// VIDA
// まえ:'Siempre está de frente. Si das la vuelta para verla por atrás, ella también da la vuelta.'
// うしろ:'Es la otra cara de la que saluda. Se entera de todo un poco después, y tiene más hambre.'
// Saludo
// まえ:'Buenas noches. No, por atrás no. Quédate ahí.'
// うしろ:'¿Quién anda ahí? Ah, adelante. Bueno, atrás.'
