// Preguntas propias. Añadir solo al final de cada lista: el avance se guarda por posición.
// ST y ML: [tema, pregunta, correcta, [falsas], pista 1, pista 2, por qué]
const ST = [
['Probabilidad','A y B son independientes, con P(A) = 0,4 y P(B) = 0,5. ¿Cuánto vale P(A ∪ B)?','0,7',['0,9','0,2'],'La unión no es solo la suma: la parte común se cuenta dos veces.','Si son independientes, P(A ∩ B) = P(A)·P(B).','0,4 + 0,5 − 0,4·0,5 = 0,7.'],
['Probabilidad','Una señal está presente con probabilidad 0,1. El detector avisa con probabilidad 0,9 si está y 0,1 si no está. Acaba de avisar. ¿Probabilidad de que haya señal?','0,5',['0,9','0,1'],'Es Bayes: te piden P(señal | aviso), no P(aviso | señal).','P(aviso) = 0,9·0,1 + 0,1·0,9.','0,09 / (0,09 + 0,09) = 0,5. Una señal rara hace que muchos avisos sean falsos.'],
['Probabilidad','X es uniforme en [0, 6]. ¿Varianza de X?','3',['6','36'],'Hay una fórmula que solo depende del ancho del intervalo.','(b − a)² / 12.','6² / 12 = 3.'],
['Probabilidad','Var(X) = 5. ¿Cuánto vale Var(2X − 3)?','20',['7','17'],'Sumar una constante solo desplaza: no cambia la dispersión.','Un factor a sale de la varianza como a².','2²·5 = 20. El −3 no influye.'],
['Probabilidad','X tiene media 2 y varianza 3. ¿Cuánto vale E[X²] (2. Moment)?','7',['5','4'],'La varianza se puede escribir con E[X²] y la media.','Var(X) = E[X²] − (E[X])².','3 + 2² = 7.'],
['Probabilidad','X e Y no están correlacionadas (unkorreliert). ¿Qué es seguro?','E[XY] = E[X]·E[Y]',['X e Y son independientes','E[XY] = 0'],'Piensa en la definición: covarianza igual a cero.','Cov(X,Y) = E[XY] − E[X]·E[Y].','Covarianza cero da E[XY] = E[X]E[Y]. Independencia es más fuerte, y E[XY] = 0 es ortogonalidad.'],
['Probabilidad','¿Cuándo «no correlacionadas» sí implica «independientes»?','Si son conjuntamente gaussianas',['Si tienen media cero','Si tienen la misma varianza'],'Hace falta que la densidad conjunta quede fijada por medias y covarianzas.','Es la distribución que solo necesita dos momentos.','En la gaussiana conjunta, con covarianza cero la densidad se separa en producto.'],
['Probabilidad','Var(X) = 4, Var(Y) = 9 y Cov(X,Y) = 2. ¿Var(X + Y)?','17',['13','15'],'Falta un término si solo sumas las varianzas.','El término cruzado aparece dos veces.','4 + 9 + 2·2 = 17.'],
['Procesos','En un proceso estocástico X(t), fijas un instante t₀. ¿Qué es X(t₀)?','Una variable aleatoria',['Una función del tiempo','Un número fijo'],'Imagina muchas grabaciones del mismo ruido, una encima de otra.','Mira todas las grabaciones en el mismo instante: ¿dan siempre lo mismo?','Fijar el tiempo da una variable aleatoria. Fijar la realización (Musterfunktion) da una función del tiempo.'],
['Procesos','X(t) = 2·cos(ω₀t + Φ), con Φ uniforme en [0, 2π). ¿Autocorrelación R(τ)?','2·cos(ω₀τ)',['4·cos(ω₀τ)','2, constante'],'Escribe E[X(t)·X(t+τ)] y usa el producto de cosenos.','cos a·cos b = ½[cos(a−b) + cos(a+b)]. El segundo término, promediado en Φ, se anula.','A²/2·cos(ω₀τ) = 2·cos(ω₀τ).'],
['Procesos','¿Qué pide la estacionariedad en sentido amplio (schwach stationär)?','Media constante y correlación que solo depende de τ',['Todas las densidades invariantes en el tiempo','Que cada realización sea periódica'],'«Amplio» significa pedir menos: solo dos momentos.','Primer momento y segundo momento.','La invariancia de todas las densidades es la estacionariedad estricta.'],
['Procesos','¿Cuál de estas NO puede ser la autocorrelación de un proceso real estacionario?','τ·e^(−|τ|)',['e^(−|τ|)','cos(τ)'],'Una autocorrelación real tiene una simetría y un máximo concretos.','Debe ser par, con R(0) ≥ |R(τ)|.','τ·e^(−|τ|) es impar y vale 0 en τ = 0, pero no fuera: rompe las dos reglas.'],
['Procesos','La densidad espectral S(f) vale 3 para |f| ≤ 2 y 0 fuera. ¿Potencia media?','12',['3','6'],'La potencia es el área bajo S(f).','|f| ≤ 2 incluye las frecuencias negativas.','3·4 = 12, que también es R(0).'],
['Procesos','¿Cómo es el ruido blanco (weißes Rauschen) ideal?','Espectro constante y correlación en forma de delta',['Espectro en forma de delta y correlación constante','Siempre gaussiano'],'«Blanco» habla de las frecuencias, como en la luz.','La transformada de Fourier de una delta es…','Espectro plano equivale a R(τ) ∝ δ(τ). Blanco no obliga a gaussiano.'],
['Procesos','R(0) = 13 y la media es 3. ¿Varianza del proceso?','4',['13','10'],'R(0) es la potencia total, con la media incluida.','C(τ) = R(τ) − m².','13 − 3² = 4.'],
['Procesos','¿Qué une la autocorrelación con la densidad espectral de potencia?','La transformada de Fourier',['La derivada','La convolución consigo misma'],'Una vive en τ y la otra en f.','Es el teorema de Wiener-Khinchin.','S(f) es la transformada de Fourier de R(τ) si el proceso es estacionario.'],
['Procesos','¿Qué permite la ergodicidad?','Calcular promedios con una sola realización larga',['Que la media cambie con el tiempo','Que el proceso sea gaussiano'],'En la práctica solo tienes una grabación.','Media temporal = media del conjunto (Scharmittel).','Si es ergódico, el promedio en el tiempo coincide con el del conjunto.'],
['Decisión','Regla MAP: ¿cuándo se elige H₁?','Si p(x|H₁)·P(H₁) > p(x|H₀)·P(H₀)',['Si p(x|H₁) > p(x|H₀)','Si P(H₁) > P(H₀)'],'MAP compara probabilidades a posteriori.','Usa Bayes: el denominador p(x) es igual en los dos lados.','Pesan los datos y las probabilidades a priori. Sin las a priori sería el test ML.'],
['Decisión','¿Cuándo dan lo mismo el test MAP y el de máxima verosimilitud?','Si las hipótesis son igual de probables a priori',['Si el ruido es blanco','Siempre'],'¿Qué tiene MAP que ML no usa?','Si P(H₀) = P(H₁), ese factor se cancela.','Con a priori iguales solo queda comparar verosimilitudes.'],
['Decisión','H₀: x ~ N(0, σ²). H₁: x ~ N(2, σ²). A priori iguales. ¿Umbral óptimo?','x = 1',['x = 0','x = 2'],'Dibuja las dos campanas.','Busca dónde se cruzan: misma altura y mismo ancho.','Se cruzan a mitad de camino: (0 + 2)/2 = 1.'],
['Decisión','Mismo caso, N(0,1) contra N(2,1), pero P(H₀)/P(H₁) = e². ¿Umbral MAP?','x = 2',['x = 1','x = 0'],'H₀ es más probable: debes exigir más para elegir H₁.','Umbral = m/2 + (σ²/m)·ln(P₀/P₁).','1 + (1/2)·2 = 2. El umbral se aleja de la hipótesis más probable.'],
['Decisión','¿Qué dibuja la curva ROC?','Detección (P_D) frente a falsa alarma (P_F)',['Error frente a número de muestras','Umbral frente a ruido'],'Se recorre cambiando el umbral.','En cada umbral se ganan aciertos a cambio de avisos falsos.','Cada punto es un umbral: P_F en horizontal y P_D en vertical.'],
['Decisión','Eliges H₁ si x supera un umbral y lo bajas. ¿Qué pasa?','Suben P_D y P_F',['Sube P_D y baja P_F','Bajan las dos'],'Ahora es más fácil decir «H₁».','Eso vale tanto si H₁ es cierta como si no lo es.','Más detecciones y más falsas alarmas: te mueves hacia arriba a la derecha en la ROC.'],
['Decisión','¿Para qué sirve el test minimax?','Protegerse cuando no se conocen las probabilidades a priori',['Ir más rápido con pocos datos','Eliminar las falsas alarmas'],'Bayes necesita un dato que a veces no tienes.','Minimiza el máximo: el riesgo en el peor caso.','Minimiza el riesgo de Bayes para la a priori más desfavorable.'],
['Decisión','Una ROC es justo la diagonal P_D = P_F. ¿Qué significa?','Equivale a decidir al azar',['Es el detector perfecto','El umbral está mal elegido'],'Avisa igual haya señal o no.','El detector ideal pasa por la esquina P_F = 0, P_D = 1.','En la diagonal, la medida no aporta información.'],
['Decisión','Test de Bayes: acertar cuesta 0, una falsa alarma cuesta 2 y un fallo de detección cuesta 1. A priori iguales. ¿Umbral para p(x|H₁)/p(x|H₀)?','2',['1','0,5'],'La falsa alarma es más cara: hay que exigir más.','Umbral = (coste falsa alarma·P₀) / (coste fallo·P₁).','(2·0,5) / (1·0,5) = 2.'],
['Estimación','¿Qué es el sesgo (Bias) de un estimador?','E[θ̂] − θ',['La varianza de θ̂','θ̂ − E[θ̂]'],'Es un error sistemático, no de una sola medida.','Compara el valor medio del estimador con el verdadero.','Si E[θ̂] = θ, es insesgado (erwartungstreu).'],
['Estimación','Estimas la varianza dividiendo entre N, usando la media muestral. N = 5 y σ² = 10. ¿Valor esperado?','8',['10','12,5'],'Usar la media de los propios datos hace que la dispersión parezca menor.','E = (N − 1)/N · σ².','4/5·10 = 8. Por eso se divide entre N − 1.'],
['Estimación','25 muestras independientes con varianza 4. ¿Varianza de la media muestral?','0,16',['0,4','0,8'],'Al promediar, el ruido se compensa.','σ²/N, no σ/√N.','4/25 = 0,16. Su desviación típica es 0,4.'],
['Estimación','Un estimador tiene varianza 3 y sesgo 2. ¿Error cuadrático medio (MSE)?','7',['5','1'],'El MSE junta los dos tipos de error.','El sesgo entra al cuadrado.','3 + 2² = 7.'],
['Estimación','¿Qué da la cota de Cramér-Rao?','La varianza mínima posible de un estimador insesgado',['El sesgo máximo permitido','La varianza del estimador ML'],'Es un límite, no un estimador.','Dice: «mejor que esto no se puede».','Ningún estimador insesgado baja de 1 / información de Fisher.'],
['Estimación','La información de Fisher es 50. ¿Mínima varianza de un estimador insesgado?','0,02',['50','0,14'],'Más información, menos varianza.','Es el inverso, sin raíz.','1/50 = 0,02.'],
['Estimación','Un estimador insesgado alcanza la cota de Cramér-Rao. ¿Cómo se llama?','Eficiente (wirksam)',['Consistente','Robusto'],'No se puede mejorar su varianza.','En alemán la palabra es «wirksam».','Eficiente = llega a la cota. Consistente habla de N → ∞.'],
['Estimación','¿Qué significa que un estimador sea consistente?','Converge al valor verdadero cuando N crece',['Es insesgado para todo N','Da siempre el mismo resultado'],'Piensa en tener cada vez más datos.','Convergencia en probabilidad.','Puede tener sesgo con N pequeño y aun así ser consistente.'],
['Estimación','Densidad λ·e^(−λx), datos 1, 2 y 3. ¿Estimación ML de λ?','0,5',['2','6'],'Escribe el logaritmo de la verosimilitud y derívalo.','N·ln λ − λ·Σx. Iguala la derivada a 0.','λ = N/Σx = 3/6 = 0,5.'],
['Estimación','Ajustas y = a·x por mínimos cuadrados a (1, 2) y (2, 3). ¿Cuánto vale a?','1,6',['1,75','1,67'],'Minimiza Σ(y − a·x)².','a = Σxy / Σx².','(2 + 6)/(1 + 4) = 1,6. Promediar y/x daría 1,75, que no es mínimos cuadrados.'],
['Estimación','¿Con qué ruido coinciden mínimos cuadrados y máxima verosimilitud?','Gaussiano, independiente y de varianza igual',['Uniforme','Cualquiera de media cero'],'Mira el exponente de cada densidad.','El logaritmo de una de ellas es una suma de cuadrados.','Con ese ruido, maximizar la verosimilitud es minimizar Σ error².'],
['Sistemas LTI','Entrada con media 4 en un filtro h = {1; 0,5; 0,25}. ¿Media de la salida?','7',['4','1,75'],'La media se comporta como una señal constante.','Multiplica por H(0) = Σh[n].','4·1,75 = 7.'],
['Sistemas LTI','¿Relación entre los espectros de potencia de entrada y salida?','S_yy = |H|²·S_xx',['S_yy = H·S_xx','S_yy = |H|·S_xx'],'La potencia va con el cuadrado de la amplitud.','La fase del filtro no aparece.','H·S_xx, sin módulo ni cuadrado, es un espectro cruzado.'],
['Sistemas LTI','A cierta frecuencia |H| = 3 y S_xx = 2. ¿S_yy?','18',['6','12'],'Usa la relación entre espectros de potencia.','El 3 va al cuadrado.','9·2 = 18.'],
['Sistemas LTI','Ruido blanco discreto de varianza 2 pasa por h = {1, −1}. ¿Varianza de la salida?','4',['0','2'],'Las muestras de entrada no están correlacionadas: sus varianzas se suman.','σ²·Σh[n]².','2·(1 + 1) = 4. El signo menos no resta potencia.'],
['Sistemas LTI','Mismo filtro h = {1, −1}, ruido blanco de varianza 2. ¿Autocorrelación de la salida en k = 1?','−2',['0','2'],'Dos salidas seguidas comparten una muestra de entrada.','σ²·Σh[n]·h[n+1].','2·(1·(−1)) = −2. El filtro crea correlación aunque la entrada fuera blanca.'],
['Procesos lineales','Un proceso MA(2) con entrada blanca. ¿Dónde es cero su autocorrelación?','Para |k| > 2',['Solo en k = 2','En ningún sitio'],'¿Cuántas muestras de ruido usa cada salida?','Si dos salidas no comparten ninguna, no se correlacionan.','Un MA(q) tiene memoria finita: R[k] = 0 si |k| > q.'],
['Procesos lineales','AR(1): x[n] = 0,5·x[n−1] + w[n], con varianza de w igual a 3. ¿Varianza de x?','4',['6','3'],'En régimen estacionario x[n] y x[n−1] tienen la misma varianza.','σx² = 0,25·σx² + 3.','3 / (1 − 0,25) = 4.'],
['Procesos lineales','En ese AR(1), a = 0,5 y R[0] = 4. ¿R[2]?','1',['2','0'],'Cada paso multiplica por el mismo factor.','R[k] = a^|k|·R[0].','0,25·4 = 1. En un AR no se corta de golpe: decae.'],
['Procesos lineales','Yule-Walker para x[n] = a·x[n−1] + w[n]: R[0] = 5 y R[1] = 4. ¿a?','0,8',['1,25','0,2'],'Multiplica la ecuación por x[n−1] y toma la esperanza.','R[1] = a·R[0].','4/5 = 0,8.'],
['Procesos lineales','Sigue: R[0] = 5, R[1] = 4 y a = 0,8. ¿Varianza del ruido w?','1,8',['1','3,2'],'Ahora multiplica por x[n] y toma la esperanza.','σw² = R[0] − a·R[1].','5 − 0,8·4 = 1,8.'],
['Procesos lineales','¿Qué AR(1) causal es estacionario?','x[n] = −0,9·x[n−1] + w[n]',['x[n] = 1,2·x[n−1] + w[n]','x[n] = x[n−1] + w[n]'],'Pregúntate si la varianza se queda finita.','El polo debe estar dentro del círculo unidad: |a| < 1.','|−0,9| < 1. Con a = 1 es un paseo aleatorio y su varianza crece.'],
['Procesos lineales','La autocorrelación se corta de golpe tras k = 3. ¿Qué modelo encaja mejor?','MA(3)',['AR(3)','AR(1)'],'Un modelo tiene memoria finita y el otro decae poco a poco.','Los AR no se cortan en la autocorrelación.','El corte en k = q señala un MA(q).'],
['Filtro de Wiener','¿Qué minimiza el filtro de Wiener?','El error cuadrático medio',['El error máximo','La energía de la salida'],'Compara la señal deseada con la estimada.','E[(s − ŝ)²].','Es el filtro lineal óptimo en sentido MSE.'],
['Filtro de Wiener','Señal y ruido sin correlación, medias cero, filtro no causal. A una frecuencia S_ss = 3 y S_nn = 1. ¿H?','0,75',['3','0,25'],'El filtro deja pasar según cuánto hay de señal.','H = S_ss / (S_ss + S_nn).','3/4 = 0,75.'],
['Filtro de Wiener','¿Qué dice el principio de ortogonalidad?','El error óptimo no se correlaciona con los datos usados',['La señal es ortogonal al ruido siempre','El filtro tiene coeficientes ortogonales'],'Si quedara relación entre error y datos, aún podrías mejorar.','E[e·x] = 0 para cada dato x usado.','De esa condición salen las ecuaciones de Wiener-Hopf.'],
['Filtro de Wiener','En una banda solo hay ruido y nada de señal. ¿Qué hace el filtro de Wiener ahí?','La atenúa hasta cero',['La deja igual','La amplifica para compensar'],'Pon S_ss = 0 en la fórmula.','H = 0 / (0 + S_nn).','H = 0: ahí no hay nada útil que conservar.'],
['Estadística de señales','Estimas la autocorrelación dividiendo entre N, no entre N − |k|. ¿Qué pasa?','Tiene sesgo, pero suele variar menos en k grandes',['No tiene sesgo','Falla para k = 0'],'¿Cuántos productos sumas de verdad en el retardo k?','Sumas N − |k| productos y divides entre más.','E = (N − |k|)/N·R[k]. Además da siempre un espectro no negativo.'],
['Estadística de señales','Alargas la grabación. ¿Qué pasa con la varianza del periodograma simple?','No tiende a cero',['Baja como 1/N','Baja como 1/N²'],'Más datos dan más frecuencias, no más promedio en cada una.','Su varianza ronda S(f)².','Por eso no es un estimador consistente y hay que promediar o suavizar.'],
['Estadística de señales','Partes la señal en K trozos y promedias los periodogramas (Bartlett). ¿Resultado?','Menos varianza y peor resolución en frecuencia',['Menos varianza y mejor resolución','Más varianza y mejor resolución'],'Cada trozo es más corto.','Resolución ≈ 1 / duración del trozo.','La varianza baja más o menos como 1/K, a cambio de resolución.'],
['Estadística de señales','x = {1, 2, 3}, media conocida igual a cero. Estima R[1] dividiendo entre N.','8/3',['4','8'],'Multiplica cada muestra por la siguiente.','1·2 + 2·3, y divide entre 3.','8/3 ≈ 2,67. Dividiendo entre N − 1 saldría 4.'],
['Estadística de señales','Tienes una grabación y quieres los parámetros de un AR(p). ¿Camino habitual?','Estimar R[0]…R[p] y resolver Yule-Walker',['Leer los parámetros del máximo de la señal','Dividir la señal entre su media'],'¿Qué ecuaciones unen los parámetros con la autocorrelación?','Son lineales en los parámetros.','Se cambian las correlaciones verdaderas por las estimadas y se resuelve el sistema.'],
];
const ML = [
['Bayes','¿Qué clase minimiza la probabilidad de error?','La de mayor probabilidad a posteriori',['La más frecuente siempre','La de mayor p(x|C), sin mirar P(C)'],'Se decide después de ver x.','Compara P(C|x), no solo p(x|C).','La regla de Bayes combina likelihood y prior.'],
['Bayes','P(spam) = 0,4. La palabra «oferta» sale en el 60 % del spam y en el 10 % del resto. Un correo la tiene. ¿P(spam | oferta)?','0,8',['0,6','0,24'],'Escribe los dos caminos por los que puede salir «oferta».','0,4·0,6 y 0,6·0,1.','0,24 / (0,24 + 0,06) = 0,8.'],
['Bayes','¿Qué supone Naive Bayes?','Las variables son independientes dentro de cada clase',['Las clases son igual de probables','Las variables son gaussianas'],'«Naive» por simplificar la probabilidad conjunta.','p(x₁, x₂ | C) = p(x₁|C)·p(x₂|C).','Es independencia condicional a la clase. La gaussiana es solo una variante.'],
['Bayes','Equivocarse cuesta 1 y rechazar (reject) cuesta 0,2. La mejor clase tiene posterior 0,7. ¿Qué haces?','Rechazar',['Elegir esa clase','Elegir la segunda clase'],'Compara el riesgo de las dos acciones.','Elegir tiene riesgo 1 − 0,7.','0,3 > 0,2: sale más barato rechazar.'],
['Paramétricos','Una moneda da 7 caras en 10 tiros. ¿Estimación ML de p?','0,7',['0,5','0,67'],'¿Qué p hace más probable lo que viste?','Es la proporción observada.','7/10. El 0,5 sería usar una creencia previa.'],
['Paramétricos','Mismos 7 de 10, pero con prior Beta(2, 2). ¿Estimación MAP de p?','0,67',['0,7','0,5'],'El prior tira un poco hacia el centro.','(caras + a − 1) / (n + a + b − 2).','8/12 ≈ 0,67.'],
['Paramétricos','Un polinomio de grado muy alto con pocos datos. ¿Qué tiene?','Poco sesgo y mucha varianza',['Mucho sesgo y poca varianza','Poco de los dos'],'Imagina repetirlo con otros datos: ¿cambia mucho la curva?','Se pega a cada punto, también al ruido.','Es sobreajuste (overfitting).'],
['Paramétricos','Dos clases gaussianas en 1D, misma varianza y mismo prior, medias 2 y 8. ¿Frontera?','x = 5',['x = 8','x = 6,4'],'Dibuja las dos campanas.','Con todo igual, solo importa la distancia a cada media.','Punto medio: (2 + 8)/2 = 5.'],
['Paramétricos','En ridge regression subes λ. ¿Qué pasa?','Pesos más pequeños: más sesgo y menos varianza',['Pesos más grandes y menos sesgo','Nada, solo entrena más rápido'],'λ castiga algo: ¿el qué?','Se suma λ·Σw² al error.','El modelo se vuelve más rígido y estable.'],
['Paramétricos','¿Cuándo minimizar el error cuadrático equivale a máxima verosimilitud?','Con ruido gaussiano de varianza constante',['Con cualquier ruido','Solo si hay muchos datos'],'Mira el exponente de la densidad del ruido.','−log de una gaussiana es un cuadrado más una constante.','Con otro ruido, por ejemplo Laplace, saldría el error absoluto.'],
['Multivariantes','Una matriz de covarianza de 4 variables. ¿Cuántos parámetros distintos tiene?','10',['16','4'],'La matriz es simétrica.','d·(d + 1)/2.','4·5/2 = 10.'],
['Multivariantes','Clases gaussianas con la misma matriz de covarianza. ¿Forma de la frontera?','Lineal',['Cuadrática','Circular'],'Resta los dos logaritmos y mira qué términos quedan.','xᵀΣ⁻¹x es igual en las dos clases y se cancela.','Con covarianzas distintas no se cancela y la frontera es cuadrática.'],
['Multivariantes','Σ = diag(4, 1) y x − μ = (2, 1). ¿Distancia de Mahalanobis al cuadrado?','2',['5','3'],'No todas las direcciones cuentan igual.','Divide cada diferencia al cuadrado entre su varianza.','4/4 + 1/1 = 2. La euclídea al cuadrado sería 5.'],
['Multivariantes','Priors iguales y covarianza σ²I en todas las clases. ¿A qué se reduce el clasificador?','A elegir la media más cercana',['A elegir la clase más grande','A un árbol de decisión'],'¿Qué queda si todo lo demás es igual?','Solo queda ‖x − μ‖².','Es el nearest mean classifier, con distancia euclídea.'],
['Multivariantes','Cov(X,Y) = 3 y desviaciones típicas 2 y 3. ¿Correlación?','0,5',['3','0,08'],'La correlación va de −1 a 1.','Divide entre el producto de desviaciones, no de varianzas.','3/(2·3) = 0,5.'],
['Reducir dimensión','¿Qué dirección es la primera componente de PCA?','El autovector de mayor autovalor de la covarianza',['La variable con más datos','La que mejor separa las clases'],'PCA no mira etiquetas.','Busca la dirección de máxima varianza.','El autovalor es la varianza en esa dirección.'],
['Reducir dimensión','Autovalores 6, 3 y 1. ¿Cuánta varianza conservan dos componentes?','90 %',['60 %','67 %'],'Suma los que te quedas y compara con el total.','(6 + 3) / (6 + 3 + 1).','9/10 = 90 %.'],
['Reducir dimensión','¿Diferencia principal entre PCA y LDA?','LDA usa las etiquetas de clase',['PCA usa las etiquetas de clase','LDA no es lineal'],'Una es supervisada.','LDA separa clases, PCA conserva varianza.','Las dos son proyecciones lineales.'],
['Reducir dimensión','3 clases y 10 variables. ¿Cuántas dimensiones como máximo da LDA?','2',['3','10'],'Lo limita el número de clases.','K − 1.','Tres medias caben en un plano: 2 dimensiones.'],
['Reducir dimensión','Una variable en metros y otra en milímetros. ¿Qué haces antes de PCA?','Estandarizar las variables',['Borrar una de las dos','Nada, PCA no depende de la escala'],'PCA persigue varianza. ¿Cambia con las unidades?','La de milímetros tendría números enormes.','Sin estandarizar gana la variable de números más grandes.'],
['Reducir dimensión','Forward selection añade la mejor variable en cada paso. ¿Garantiza el mejor subconjunto?','No, es un método voraz (greedy)',['Sí, siempre','Sí, si hay pocas variables'],'¿Vuelve atrás alguna vez?','Dos variables pueden ser útiles solo juntas.','Decide paso a paso y puede perderse una buena combinación.'],
['Clustering','En K-means, tras asignar los puntos, ¿cómo se actualiza cada centro?','Con la media de sus puntos',['Con el punto más lejano','Al azar'],'El nombre lo dice.','Es lo que minimiza la suma de distancias al cuadrado.','Asignar y promediar, hasta que nada cambie.'],
['Clustering','Los centros están en 2 y 9. ¿A cuál va el punto 5?','Al 2',['Al 9','Empatan'],'Mide las dos distancias.','3 contra 4.','|5 − 2| = 3 es menor que |5 − 9| = 4.'],
['Clustering','¿Qué se puede asegurar de K-means?','El error no sube, pero puede quedar en un óptimo local',['Siempre halla el óptimo global','Halla solo el número K ideal'],'¿Qué pasa si cambias los centros iniciales?','Por eso se repite con varios inicios.','Converge, pero el resultado depende del inicio, y K lo eliges tú.'],
['Clustering','En EM para mezclas gaussianas, ¿qué hace el paso E?','Calcula la probabilidad de que cada punto sea de cada grupo',['Recalcula medias y covarianzas','Elige el número de grupos'],'E de expectation: con parámetros fijos.','Son las «responsabilidades».','El paso M usa esas probabilidades para actualizar los parámetros.'],
['Clustering','Grupos {1, 2} y {5, 9}. ¿Distancia con single link?','3',['8','5,5'],'Single: el par más cercano entre los dos grupos.','¿Qué puntos se miran de frente?','5 − 2 = 3. Con complete link sería 9 − 1 = 8.'],
['No paramétricos','k-NN con k = 1. ¿Qué suele pasar?','Sigue el ruido: mucha varianza',['Frontera muy suave: mucho sesgo','Ignora los datos cercanos'],'Un solo vecino decide.','¿Y si ese vecino está mal etiquetado?','Al subir k baja la varianza y sube el sesgo.'],
['No paramétricos','Histograma: 100 puntos, 10 caen en una barra de ancho 0,5. ¿Densidad estimada ahí?','0,2',['0,1','0,05'],'Una densidad, por su ancho, da una probabilidad.','Puntos / (N · ancho).','10/(100·0,5) = 0,2.'],
['No paramétricos','En un estimador de kernel aumentas mucho el ancho h. ¿Resultado?','Curva más suave, con más sesgo',['Curva con más picos','Densidad exacta'],'Cada punto se convierte en un bulto de ancho h.','Bultos anchos se funden entre sí.','h pequeño da picos (varianza) y h grande borra detalle (sesgo).'],
['No paramétricos','¿Cuándo hace k-NN casi todo el trabajo?','Al predecir',['Al entrenar','Al elegir las etiquetas'],'Entrenar es solo guardar algo.','Para cada punto nuevo hay que medir distancias.','Es lazy learning: guarda los datos y calcula al final.'],
['No paramétricos','¿Qué es la maldición de la dimensión (curse of dimensionality)?','Con muchas variables los datos quedan muy dispersos',['Con muchas variables sobran datos','El ordenador se queda sin memoria siempre'],'Compara 10 puntos en una línea y en un cubo.','El volumen crece de forma exponencial.','Los «vecinos» dejan de estar cerca y hacen falta muchísimos más datos.'],
['Árboles','Un nodo tiene 4 positivos y 4 negativos. ¿Entropía?','1 bit',['0 bits','0,5 bits'],'Es la mezcla más incierta con dos clases.','−½·log₂½ − ½·log₂½.','½ + ½ = 1. Un nodo puro tendría 0.'],
['Árboles','Nodo 4+/4−. Una pregunta lo parte en 3+/1− y 1+/3−, con entropía 0,81 cada uno. ¿Ganancia de información?','0,19',['0,81','0,5'],'Ganancia = antes − después.','Antes hay 1 bit. Después, la media ponderada.','1 − 0,81 = 0,19.'],
['Árboles','Un nodo tiene 3 de una clase y 1 de otra. ¿Índice de Gini?','0,375',['0,25','0,75'],'Mide la mezcla con cuadrados.','1 − Σp².','1 − (0,75² + 0,25²) = 0,375. El 0,25 es el error de clasificación.'],
['Árboles','¿Para qué se poda (pruning) un árbol?','Para reducir el sobreajuste',['Para que acierte todo el entrenamiento','Para añadir variables'],'Un árbol sin límite memoriza.','Se quitan ramas que no ayudan en validación.','Pierde algo en entrenamiento y generaliza mejor.'],
['Árboles','¿Qué mejora sobre todo un random forest frente a un árbol profundo?','Baja la varianza',['Baja el sesgo','Es más fácil de leer'],'Promedia muchos árboles distintos.','Promediar errores poco correlacionados los compensa.','Cada árbol ve datos y variables al azar. A cambio, se interpreta peor.'],
['Árboles','En un árbol de regresión con error cuadrático, ¿qué predice una hoja?','La media de sus datos',['La clase más votada','El valor máximo'],'La salida es un número.','¿Qué constante minimiza Σ(y − c)²?','La media. El voto es para clasificación.'],
['Redes neuronales','¿Qué no puede aprender un perceptrón de una sola capa?','XOR',['AND','OR'],'Solo puede trazar una recta.','Dibuja los cuatro puntos y prueba a separarlos.','XOR no es linealmente separable: hace falta una capa oculta.'],
['Redes neuronales','Neurona ReLU: w = (2, −1), sesgo 0,5 y entrada (1, 3). ¿Salida?','0',['−0,5','0,5'],'Primero la suma, luego la activación.','2·1 − 1·3 + 0,5.','La suma es −0,5 y ReLU convierte lo negativo en 0.'],
['Redes neuronales','¿Valor máximo de la derivada de la sigmoide?','0,25',['1','0,5'],'σ′ = σ·(1 − σ).','¿Dónde es mayor ese producto?','En σ = 0,5 da 0,25. Con muchas capas, el gradiente se encoge.'],
['Redes neuronales','Red densa: 3 entradas, 4 ocultas y 2 salidas, con sesgos. ¿Parámetros?','26',['20','24'],'Cuenta capa por capa y no olvides los sesgos.','(3 + 1)·4 y (4 + 1)·2.','16 + 10 = 26.'],
['Redes neuronales','w = 2, gradiente 4 y learning rate 0,1. ¿Nuevo w?','1,6',['2,4','−2'],'Se baja la cuesta: en contra del gradiente.','w − η·g.','2 − 0,1·4 = 1,6.'],
['Redes neuronales','¿Qué es backpropagation?','La regla de la cadena aplicada desde la salida hacia atrás',['Probar pesos al azar','Entrenar la red al revés, de salida a entrada'],'Hay que saber cuánto influye cada peso en el error.','Se reutilizan derivadas ya calculadas.','Da los gradientes. El optimizador es quien cambia los pesos.'],
['Redes neuronales','La red da probabilidad 0,5 a la clase correcta. ¿Cross-entropy (logaritmo natural)?','0,69',['0,5','0'],'Solo cuenta la probabilidad de la clase correcta.','−ln(0,5).','ln 2 ≈ 0,69. Con probabilidad 1 sería 0.'],
['Refuerzo','Recompensas 4, 2 y 4, con γ = 0,5. ¿Retorno desde el principio?','6',['10','5'],'Lo que llega más tarde vale menos.','4 + γ·2 + γ²·4.','4 + 1 + 1 = 6.'],
['Refuerzo','Q-learning: Q = 2, r = 1, γ = 0,9, mejor Q siguiente = 10 y α = 0,5. ¿Nuevo Q?','6',['10','4'],'Primero el objetivo (target), luego un paso parcial hacia él.','Target = 1 + 0,9·10.','2 + 0,5·(10 − 2) = 6.'],
['Refuerzo','¿Para qué sirve ε-greedy?','Para explorar a veces y aprovechar lo aprendido casi siempre',['Para bajar γ poco a poco','Para elegir siempre la mejor acción'],'Si siempre haces lo mismo, no descubres nada.','Con probabilidad ε, acción al azar.','Es el equilibrio exploration / exploitation.'],
['Refuerzo','¿Diferencia entre Q-learning y SARSA?','Q-learning usa la mejor acción siguiente; SARSA, la que de verdad toma',['SARSA no usa recompensas','Q-learning necesita un modelo del entorno'],'SARSA: State, Action, Reward, State, Action.','Mira la última A de SARSA.','Q-learning es off-policy y SARSA on-policy.'],
['Refuerzo','Acción A: recompensa 5 y termina. Acción B: recompensa 1 y va a un estado de valor 10. γ = 0,9. ¿Valor óptimo?','10',['5','11'],'Calcula el valor de cada acción y quédate con el mayor.','B: 1 + 0,9·10.','máx(5, 10) = 10. El 11 olvida el descuento.'],
['Evaluar modelos','8 aciertos positivos, 2 falsos positivos y 8 falsos negativos. ¿Precision?','0,8',['0,5','0,44'],'De lo que marcaste positivo, ¿cuánto lo era?','TP / (TP + FP).','8/10 = 0,8.'],
['Evaluar modelos','Mismos números: TP = 8, FP = 2, FN = 8. ¿Recall?','0,5',['0,8','0,44'],'De todo lo positivo real, ¿cuánto encontraste?','TP / (TP + FN).','8/16 = 0,5.'],
['Evaluar modelos','Error de entrenamiento muy bajo y de validación alto. ¿Qué ocurre?','Sobreajuste (overfitting)',['Subajuste (underfitting)','Todo va bien'],'¿Aprendió la regla o memorizó?','Falla en lo que no ha visto.','Ayudan más datos, regularizar o un modelo más simple.'],
['Evaluar modelos','¿Con qué datos se eligen los hiperparámetros?','Validación',['Test','Entrenamiento'],'El test se usa una sola vez, al final.','Si eliges con test, tu nota sale inflada.','Entrenar, elegir con validación y medir con test.'],
['Evaluar modelos','En 5-fold cross-validation, ¿cuántas veces valida cada dato?','Una',['Cinco','Cuatro'],'Hay cinco grupos y cinco vueltas.','En cada vuelta valida un grupo distinto.','Entrena cuatro veces y valida una.'],
];
// Idiomas: frase con {hueco} | pista de sentido | falsas
const DE = `Ich lerne Deutsch, {um} in Deutschland studieren zu können.|para|damit,für
{Obwohl} es regnet, gehen wir spazieren.|aunque|Trotzdem,Weil
Er hat viel gelernt. {Trotzdem} war die Prüfung schwer.|a pesar de eso|Obwohl,Denn
{Je} mehr ich übe, desto sicherer werde ich.|cuanto (más)|So,Wie
Ich warte seit einer Stunde {auf} den Zug.|verbo warten + preposición|für,an
Sie interessiert sich {für} Satellitenbilder.|sich interessieren + preposición|an,über
Das hängt {vom} Wetter ab.|depende del|am,zum
Wir müssen eine Entscheidung {treffen}.|tomar (una decisión)|machen,geben
Diese Frage spielt eine wichtige {Rolle}.|desempeña un papel|Teil,Platz
Ich möchte zu diesem Thema {Stellung} nehmen.|tomar posición|Meinung,Stelle
Wenn ich mehr Zeit {hätte}, würde ich mehr lesen.|tuviera|habe,hatte
An deiner Stelle {würde} ich früher anfangen.|yo que tú, empezaría|werde,wurde
Das Formular {muss} bis Freitag abgegeben werden.|debe (ser entregado)|hat,ist
Der Antrag ist gestern abgelehnt {worden}.|fue rechazado (pasiva en Perfekt)|werden,geworden
Das ist der Kollege, {dessen} Vortrag mir gefallen hat.|cuyo|deren,dem
Die Firma, bei {der} ich arbeite, ist klein.|en la que (dativo femenino)|die,denen
{Während} ich koche, höre ich Radio.|mientras|Bis,Damit
{Nachdem} ich gegessen hatte, ging ich los.|después de que|Bevor,Während
{Sobald} ich zu Hause bin, rufe ich dich an.|en cuanto|Bis,Obwohl
Er geht zur Arbeit, {ohne} zu frühstücken.|sin|um,statt dass
{Statt} zu lernen, hat er geschlafen.|en vez de|Um,Damit
Sie spricht nicht nur Spanisch, {sondern} auch Englisch.|sino|aber,oder
Ich trinke weder Kaffee {noch} Tee.|ni|oder,und
{Einerseits} ist die Stadt teuer, andererseits gibt es viele Jobs.|por un lado|Andererseits,Zuerst
Wegen {des} Streiks fällt der Zug aus.|genitivo masculino|dem,den
Ich freue mich {auf} die Ferien nächste Woche.|sich freuen, algo futuro|über,an
Ich habe mich sehr {über} dein Geschenk gefreut.|sich freuen, algo ya recibido|auf,für
Meiner {Meinung} nach ist das richtig.|en mi opinión|Stellung,Idee
Der Vorteil besteht {darin}, dass man Zeit spart.|consiste en que|daran,damit
Ich bin damit {einverstanden}.|de acuerdo|einverstehen,zufriedene
Er tut so, als {ob} er schliefe.|como si|dass,weil
Könnten Sie mir bitte {Bescheid} geben?|avisarme|Hinweis,Kenntnis
Die Zahl der Studierenden ist {gestiegen}.|ha subido|gestiegt,gesteigert
Darüber muss ich {nachdenken}.|pensarlo, reflexionar|denken,nachgedacht
Ich habe vergessen, den Brief {abzuschicken}.|enviar (con zu)|abschicken,abgeschickt
Das lässt sich leicht {erklären}.|se puede explicar|erklärt,zu erklären
Ich schreibe Ihnen, {weil} ich eine Frage zur Prüfung habe.|porque (verbo al final)|denn,deshalb
Ich wäre Ihnen sehr {dankbar}, wenn Sie mir helfen könnten.|agradecer, en un correo formal|danke,gedankt
Wenn ich das gewusst {hätte}, wäre ich früher gekommen.|hubiera (sabido)|habe,wäre
Er {hätte} sich früher anmelden sollen.|debería haberse inscrito|wäre,würde
Die E-Mail {wird} morgen verschickt.|será enviada (pasiva)|hat,war
{Aufgrund} der Verspätung habe ich den Anschluss verpasst.|a causa de (+ genitivo)|Trotz,Während
Ich bin der Meinung, {dass} Studierende mehr Zeit brauchen.|que, después de una opinión|das,ob
Dagegen {spricht}, dass die Kosten hoch sind.|en contra está que|sagt,steht
Es kommt {darauf} an, wie viel Zeit man hat.|depende de|davon,daran
Die Grafik {zeigt}, dass der Verbrauch sinkt.|muestra|sieht,zeichnet
Der Zug kam später an {als} geplant.|de lo (planeado)|wie,dass
Ich habe mich {um} ein Stipendium beworben.|sich bewerben + preposición|für,auf
{Zusammenfassend} lässt sich sagen, dass beides wichtig ist.|en resumen|Zusammen,Insgesamte
Leider {konnte} ich gestern nicht am Kurs teilnehmen.|no pude|könnte,kann
Ich würde gern wissen, {ob} der Termin noch frei ist.|si, en pregunta indirecta|wenn,dass
Sie hat mir {empfohlen}, jeden Tag zu üben.|recomendado|empfehlt,empfiehlt
Der Text, {den} ich gestern gelesen habe, war lang.|que (acusativo masculino)|der,dem
Die Leute, {denen} ich geholfen habe, waren nett.|a quienes (dativo plural)|die,deren
Der Minister sagte, er {habe} davon nichts gewusst.|dijo que… (Konjunktiv I)|hat,sei
Die {steigenden} Mieten sind ein Problem.|que suben (Partizip I)|gestiegen,steigende
Der gestern {gekaufte} Laptop ist schon kaputt.|comprado (Partizip II)|kaufende,gekauften
{Trotz} des Regens fand das Fest statt.|a pesar de (+ genitivo)|Obwohl,Trotzdem
Das Problem ist schwer {zu lösen}.|difícil de resolver|gelöst,lösen
Es ist wichtig, regelmäßig {zu üben}.|practicar (Infinitiv mit zu)|üben,geübt
Ich lasse mein Fahrrad {reparieren}.|lo mando reparar|zu reparieren,repariert
Er behandelt mich, als {wäre} ich ein Kind.|como si fuera|bin,war
Ich erinnere mich gern {an} die Schulzeit.|sich erinnern + preposición|auf,über
Worüber habt ihr gesprochen? {Darüber}, wie es weitergeht.|sobre eso|Davor,Damit
Das Haus {wurde} 1950 gebaut.|fue construido|war,hat
Nach dem Studium hat er {angefangen}, bei uns zu arbeiten.|empezado|anfangen,anfing
Je länger man wartet, {desto} teurer wird es.|cuanto más…, más|als,so`;
const EN = `The results are consistent {with} earlier studies.|consistent + preposición|to,of
We need to {draw} a conclusion from the data.|sacar (una conclusión)|do,put
{Despite} the noise, the model worked well.|a pesar de|Although,However
The method relies {on} labelled images.|depende de, se apoya en|in,of
If I {had} known, I would have called you.|hubiera (sabido)|have,would
She suggested {trying} a smaller model.|suggest + verbo probar|to try,try
This raises an important {question}.|plantea una pregunta|answer,reply
Not only {does} it save time, but it also cuts costs.|inversión con not only|it does,is
The experiment was {carried} out twice.|fue realizado|taken,brought
We should take the weather into {account}.|tener en cuenta|mind,care
He is used to {working} at night.|acostumbrado a + verbo work|work,worked
The number of ships {has} increased.|the number of + have|have,are
There is little {evidence} for this claim.|pruebas (incontable)|evidences,proofs
{Whereas} radar sees through clouds, optical sensors do not.|mientras que (contraste)|Because,Despite
The two images differ {in} resolution.|differ + aspecto|at,to
It is worth {mentioning} the limitations.|vale la pena mencionar|to mention,mention
We {came} up with a simple solution.|se nos ocurrió|went,got
The paper {addresses} the problem of cloud cover.|aborda|directs,speaks
I look forward to {hearing} from you.|cierre de correo formal|hear,be heard
The {former} is faster; the latter is more accurate.|el primero|formal,before
By the time we arrived, the talk had already {begun}.|empezado|began,begin
Accuracy dropped {by} ten percent.|bajó en un (diferencia)|of,with
I would rather {stay} at home tonight.|would rather + quedarse|to stay,staying
The data {were} collected in 2025.|fueron (plural formal)|was,has
The results {suggest} that clouds reduce accuracy.|indican, sugieren|suggests,say us
{Although} the sample was small, the trend was clear.|aunque|Despite,However
We compared it with a baseline {whose} accuracy was lower.|cuya|which,that
This topic {has} been studied since 1990.|ha (sido estudiado)|is,was
The more data we collect, {the} better the model becomes.|cuanto más..., mejor|so,more
We aim {to} detect ships in cloudy images.|aim + verbo detect|at,for
It {depends} on the resolution of the sensor.|depende|depend,is depending
I have {been} living in Germany for two years.|llevo (viviendo)|be,being
There are {fewer} errors than before.|menos (contable)|less,few
I would appreciate it if you {could} send me the details.|pudiera, correo formal|can,will`;
// Lectura: [texto, pregunta, correcta, [falsas], pista]
const LE = [
['Die Bibliothek bleibt am Freitag wegen Bauarbeiten geschlossen. Ausgeliehene Bücher können trotzdem am Automaten im Eingang zurückgegeben werden.','Was kann man am Freitag machen?','Bücher zurückgeben',['Bücher ausleihen','Im Lesesaal lernen'],'Busca la frase con «trotzdem».'],
['Lena wollte eigentlich mit dem Rad fahren. Weil es aber stark regnete, nahm sie den Bus, der jedoch im Stau stand.','Warum kam Lena wohl zu spät?','Der Bus stand im Stau',['Ihr Fahrrad war kaputt','Sie hat den Bus verpasst'],'¿A qué se refiere «der» después de la coma?'],
['Immer mehr Menschen arbeiten zu Hause. Viele schätzen die gesparte Fahrzeit, vermissen aber den Austausch mit den Kollegen.','Was ist laut Text ein Nachteil?','Weniger Kontakt zu Kollegen',['Längere Fahrzeiten','Weniger Geld'],'«aber» separa lo bueno de lo malo.'],
['Wer sich bis zum 1. März anmeldet, zahlt nur die Hälfte. Danach gilt der normale Preis von 80 Euro.','Wie viel kostet die Anmeldung im Februar?','40 Euro',['80 Euro','20 Euro'],'¿Qué significa «die Hälfte»?'],
['Der Vortrag war fachlich überzeugend. Allerdings sprach der Redner so schnell, dass kaum jemand folgen konnte.','Was kritisiert der Text?','Das Tempo',['Den Inhalt','Die Länge'],'«Allerdings» introduce la crítica.'],
['Obwohl die Miete niedrig war, zog Amir nach zwei Monaten aus. Die Nachbarn feierten fast jede Nacht.','Warum ist Amir ausgezogen?','Es war zu laut',['Es war zu teuer','Er fand Arbeit in einer anderen Stadt'],'«Obwohl» descarta una de las razones.'],
['Pinguine können nicht fliegen, dafür aber hervorragend schwimmen. Ihre Flügel benutzen sie unter Wasser wie Flossen.','Wozu dienen den Pinguinen ihre Flügel?','Zum Schwimmen',['Zum Fliegen','Zum Bauen von Nestern'],'Flosse = aleta.'],
['Das Praktikum dauert drei Monate und wird bezahlt. Vorkenntnisse sind von Vorteil, aber nicht erforderlich.','Was stimmt?','Man braucht keine Vorkenntnisse',['Ohne Vorkenntnisse kann man sich nicht bewerben','Es gibt kein Geld'],'erforderlich = necesario.'],
];
// Una tarea pequeña al día, en este orden.
const TAREAS = {
 te: ['Escribe en una frase qué pregunta responde tu tesis.','Escribe tres frases: por qué ese problema importa.','Haz la lista de capítulos. Solo títulos.','Busca un artículo y apunta: qué hizo, con qué datos y qué le falta.','Describe tus datos en cinco líneas: de dónde salen, cuántos y qué formato.','Dibuja tu método en papel con cajas y flechas. Hazle una foto.','Explica una de esas cajas en cinco frases.','Escribe qué vas a medir y por qué esa medida es justa.','Guarda una copia de tu código y tu texto en un segundo sitio.','Elige una figura que vas a necesitar y escribe su pie.','Escribe tres límites de tu método.','Apunta un resultado que ya tengas, con su número y cómo lo obtuviste.','Escribe dos preguntas para tu próxima reunión.','Lee una página tuya en voz alta y arregla lo que suene raro.','Revisa cinco referencias: autor, año y título.','Escribe el primer borrador del resumen: problema, método, resultado.'],
 tr: ['Escribe una cosa que hiciste en un proyecto, con un número: cuántos, cuánto, en qué tiempo.','Busca una oferta que te guste y apunta las tres cosas que más pide.','Di en voz alta quién eres y qué haces, en 30 segundos. En inglés.','Lo mismo en alemán: 30 segundos, sin leer.','Mejora una línea de tu hoja de vida: verbo, qué hiciste, resultado.','Escribe qué problema difícil resolviste y cómo. Cuatro frases.','Apunta una empresa o un laboratorio donde te gustaría trabajar, y por qué.','Escribe en tres líneas qué hace uno de tus proyectos, para alguien que no programa.','Aprende un comando nuevo de Git y úsalo una vez.','Responde en voz alta: «¿Por qué deberíamos elegirte?» Un minuto.','Compara dos ofertas: ¿qué habilidad se repite?','Escribe el mensaje que mandarías a alguien para preguntarle por su trabajo. No lo envíes todavía.'],
};
