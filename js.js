document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. BASE DE DATOS MAESTRA (18 PROYECTOS)
    // ==========================================
    const projectsData = [
        // --- ARQUITECTURA ---
        {
            // === TU PROYECTO RESTAURADO ===
            id: 'arq-01',
            category: 'arquitectura',
            year: '2022',
            title: 'Lùumkaab Hotel Boutique', // Nota: En tu archivo original tenías este título aunque las fotos son del Hotel.
            subtitle: 'Tusismo y ocio',
            type: 'Turismo',
            shortDesc: 'Hotel boutique concebido como un refugio entre el Lago Coyuca y el Océano Pacífico, donde la arquitectura y el agua estructuran una experiencia de bienestar y contemplación.',
            cover: 'img/1Hotel Boutique Lùumkaab/1.png',
            gallery: [
                { src: 'img/1Hotel Boutique Lùumkaab/1.png', text: 'Lùumkaab Hotel Boutique se ubica en Playa Azul, Guerrero, México, entre dos paisajes de carácter opuesto y complementario: el Lago Coyuca y el Océano Pacífico. Concebido como un proyecto colaborativo, el hotel se plantea como un refugio para el descanso, la meditación y la experiencia sensorial.' },
                { src: 'img/1Hotel Boutique Lùumkaab/2.png', text: 'La propuesta aprovecha su ubicación privilegiada mediante una organización espacial clara: hacia el lago se desarrolla el cuerpo principal del hotel, mientras que hacia el mar se ubica un spa destinado al bienestar integral. Ambos extremos se articulan a través de un tercer cuerpo de agua que atraviesa el conjunto arquitectónico, funcionando como eje espacial y elemento conductor del recorrido.' },
                { src: 'img/1Hotel Boutique Lùumkaab/3.png', text: 'La planta baja se concibe como un espacio abierto y fluido, donde la piscina guía la circulación hacia áreas más íntimas ubicadas bajo las habitaciones, culminando en el restaurante con vista directa al lago. Las habitaciones se distribuyen en el segundo y tercer nivel, ofreciendo visuales tanto al interior del proyecto como al paisaje circundante.' },
                { src: 'img/1Hotel Boutique Lùumkaab/4.png', text: 'El diseño busca una experiencia inmersiva en la que arquitectura, agua y paisaje dialogan constantemente, estableciendo un equilibrio entre la serenidad y la fuerza del entorno natural.' },
                { src: 'img/1Hotel Boutique Lùumkaab/5.png', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/6.png', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/7Diagrama 1.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/8Diagrama 2.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/9Diagrama 3.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/10Sección 1.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/11Planta habitaciones 1 y 2.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/12Planta habitaciones 3 y 4.jpg', text: '' },
                { src: 'img/1Hotel Boutique Lùumkaab/13Recepción n1 (1)_page-0001.jpg', text: '' }
            ]
        },
        {
            
            id: 'arq-02',
            category: 'arquitectura',
            year: '2023',
            title: 'Arquitectura Experimental',
            subtitle: 'Archivo',
            type: 'Experimental',
            shortDesc: 'Investigación experimental sobre vivienda informal, memoria y desplazamiento, a partir del archivo fotográfico del INVU en León XIII, San José.',
            cover: 'img/2Arquitectura experimental/1.jpg',
            gallery: [
                { src: 'img/2Arquitectura experimental/1.jpg', text: 'Este proyecto de arquitectura experimental analiza el proceso de destrucción de viviendas informales en León XIII, San José; durante la década de 1960, a partir del archivo fotográfico del INVU.' },
                { src: 'img/2Arquitectura experimental/2.jpg', text: 'La investigación se centra en comprender cómo estos asentamientos se desarrollaron espacialmente en respuesta a las necesidades inmediatas de sus habitantes, los recursos disponibles para la autoconstrucción y las dinámicas comunitarias que surgieron a partir de la proximidad entre viviendas. Asimismo, se estudian los procesos de desalojo y demolición impulsados desde una lógica institucional.' },
                { src: 'img/2Arquitectura experimental/3.jpg', text: 'El archivo fotográfico fue construido con la intención de sostener una narrativa de progreso, en la que las familias desalojadas eran reubicadas en viviendas consideradas "mejoradas", pero alejadas del centro urbano y desvinculadas de sus redes sociales y territoriales originales. A partir de este material, se desarrollaron siete experimentos que abordan, desde distintas perspectivas, la relación entre memoria, desplazamiento y representación arquitectónica.' },
                { src: 'img/2Arquitectura experimental/4.jpg', text: 'Los experimentos evidencian la invisibilización de las personas habitantes dentro del archivo, así como las espacialidades generadas mediante lógicas informales y estrategias de autoconstrucción, marcadas por la urgencia y el aprovechamiento de recursos disponibles. El proyecto también analiza cómo, a través de la cercanía física entre viviendas, se configuraron redes comunitarias comparables a las de asentamientos formales.' },
                { src: 'img/2Arquitectura experimental/5.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/6.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/7.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/8.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/9.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/10.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/11.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/12.jpg', text: '' },
                { src: 'img/2Arquitectura experimental/13.jpg', text: '' }
            ]
        },
        {
            id: 'arq-03',
            category: 'arquitectura',
            year: '2021',
            title: 'Centro Etnoturístico Zhícro',
            subtitle: 'Turismo y Cultura',
            type: 'Etnoturismo',
            shortDesc: 'Proyecto arquitectónico en territorio indígena Brunca, que explora la unión entre cultura, territorio y ciclos de vida, a través de espacios de aprendizaje, producción y vinculación comunitaria.',
            cover: 'img/3Centro etnoturístico Zhícro/1.jpg',
            gallery: [
                { src: 'img/3Centro etnoturístico Zhícro/1.jpg', text: 'ZHÍCRO es la traducción de la palabra unión en la lengua nativa del territorio Brörán. Para don Paulino y su familia, la vida se entiende como un conjunto de ciclos que articulan la relación entre la persona y su entorno. Estos ciclos abarcan la alimentación, la vivienda y el trabajo, y representan una conexión constante entre el ser humano y el medio en el que se desarrolla su vida.' },
                { src: 'img/3Centro etnoturístico Zhícro/2.jpg', text: 'La familia se dedica a transmitir este conocimiento a las personas visitantes, compartiendo su forma de vida y su vínculo con el territorio. La propuesta arquitectónica busca generar conciencia sobre la relación entre las personas y el entorno natural que las rodea, acompañando y potenciando estas experiencias de visita.' },
                { src: 'img/3Centro etnoturístico Zhícro/3.jpg', text: 'El proyecto plantea la creación de un sistema de espacios que fortalece la unión entre cultura y territorio, con la intención de que estos aprendizajes puedan replicarse en otros contextos. Se proponen áreas destinadas al aprendizaje (residencia), su materialización (talleres y huertas) y, finalmente, espacios de vinculación y emprendimiento que conectan a la comunidad con personas externas, promoviendo el intercambio cultural.' },
                { src: 'img/3Centro etnoturístico Zhícro/4.jpg', text: '' },
                { src: 'img/3Centro etnoturístico Zhícro/5.jpg', text: '' },
                { src: 'img/3Centro etnoturístico Zhícro/7Planta de conjunto.jpg', text: '' },
                { src: 'img/3Centro etnoturístico Zhícro/8Planta específica de cada espacio.jpg', text: '' },
                { src: 'img/3Centro etnoturístico Zhícro/9seccion.jpg', text: '' }
            ]
        },
        // --- PLANIMETRÍA ---
        {
            id: 'plan-01', category: 'planimetria', year: '2022', title: 'Instalaciones Eléctricas - Auditorio ARQUIS UCR', subtitle: 'Iluminación y Suministro', type: 'Instalaciones',
            shortDesc: 'Propuesta de iluminación y distribución eléctrica basada en confort visual, normativa técnica y eficiencia energética.',
            cover: 'img/4Planimetría Propuesta Instalaciones Eléctricas/1.jpg',
            gallery: [
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/1.jpg', text: 'Este proyecto colaborativo desarrolla una propuesta de instalaciones eléctricas e iluminación para el auditorio de la Escuela de Arquitectura de la Universidad de Costa Rica. A partir de la aplicación de conceptos de teoría de la luz, observación del espacio y análisis crítico, se realiza un diagnóstico del estado actual del sistema de iluminación y suministro eléctrico.' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/2.jpg', text: 'El análisis permite identificar la lógica espacial del auditorio, su estructura técnica y la distribución existente de luminarias, con el fin de generar insumos para una nueva propuesta de iluminación que mejore la calidad del espacio y la experiencia del usuario. El proyecto considera criterios de confort visual, salud y adecuación a las actividades desarrolladas en el recinto.' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/3.jpg', text: 'Mediante la aplicación de diseño de iluminación en capas y la consulta de normativas y estándares internacionales, se plantea una propuesta de iluminación artificial flexible, capaz de adaptarse a distintos usos, promoviendo un consumo racional de energía y un mejor aprovechamiento de la iluminación natural disponible.' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/4.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/5.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/6.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/7.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/8.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/9.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/10.jpg', text: '' },
                { src: 'img/4Planimetría Propuesta Instalaciones Eléctricas/11.jpg', text: '' }
            ]
        },
        {
            id: 'plan-02', category: 'planimetria', year: '2022', title: 'Instalaciones Mecánicas - Seguridad y Evacuación, ARQUIS UCR', subtitle: 'Rutas de Evacuación e Incendios', type: 'Seguridad',
            shortDesc: 'Propuesta de planimetrías para la definición de rutas de evacuación, salidas de emergencia y sistemas de protección contra incendios en el edificio de la Escuela de Arquitectura de la Universidad de Costa Rica.',
            cover: 'img/5Planimetría Propuesta Instalaciones Mecánicas/1.jpg',
            gallery: [
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/1.jpg', text: 'Este proyecto aborda la ausencia de un sistema integral de seguridad y evacuación dentro del edificio de la Escuela de Arquitectura de la Universidad de Costa Rica. Actualmente, el edificio no cuenta con rutas de evacuación claramente definidas, las salidas de emergencia se encuentran obstruidas por mobiliario, y no existe un sistema de rociadores ni una distribución planificada de extintores, lo que representa un riesgo significativo para las personas usuarias del espacio.' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/2.jpg', text: 'La propuesta consiste en el desarrollo de planimetrías que establecen rutas de evacuación claras, continuas y legibles para todos los niveles del edificio, considerando los flujos reales de circulación y las condiciones espaciales existentes. Estas rutas se complementan con la ubicación estratégica de salidas de emergencia, señalización y puntos de seguridad, buscando garantizar un desalojo eficiente en situaciones de emergencia.' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/3.jpg', text: 'De manera paralela, se propone la incorporación de un sistema de rociadores automáticos y la redistribución de extintores, atendiendo criterios de cobertura, accesibilidad y normativa. El proyecto prioriza una intervención funcional y no invasiva, que mejore las condiciones de seguridad sin alterar el funcionamiento cotidiano de la escuela, integrando las instalaciones mecánicas como una capa fundamental del desempeño arquitectónico del edificio.' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/4.jpg', text: '' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/5.jpg', text: '' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/6.jpg', text: '' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/7.jpg', text: '' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/8.jpg', text: '' },
                { src: 'img/5Planimetría Propuesta Instalaciones Mecánicas/9.jpg', text: '' }
            ]
        },

        // --- INVESTIGACIÓN ---
        {
            id: 'inv-01', category: 'investigacion', year: '2025', title: 'Espacios públicos hostiles y poblaciones vulnerables en el centro de San José', subtitle: 'Tesis', type: 'Archivo',
            shortDesc: 'Investigación sobre espacio público, hostilidad urbana y poblaciones vulnerables, a partir de un archivo de arquitectura en San José.',
            cover: 'img/6Investigación Espacios públicos hostiles TFG/presentación final (2).png',
            gallery: [
                { src: 'img/6Investigación Espacios públicos hostiles TFG/1.png', text: 'La arquitectura hostil es una estrategia de diseño urbano en la que los espacios y estructuras se utilizan como herramientas para prevenir ciertas actividades o restringir el uso de ciertos espacios.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/2 objetivos.png', text: 'Espacios públicos hostiles y poblaciones vulnerables en el centro de San José es una tesis académica que analiza el espacio público como un ámbito de intercambio y conflicto, capaz de reflejar los valores sociales, políticos y culturales de la ciudad.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/3.png', text: 'La investigación parte de la observación de que los procesos contemporáneos de planificación y diseño urbano tienden a producir entornos arquitectónicos homogeneizados que perpetúan dinámicas de exclusión y hostilidad. En el contexto de Costa Rica, esta lógica ha contribuido a la desaparición de espacios públicos y culturales significativos, dificultando su uso y apropiación por parte de la población en general y, de manera más marcada, por poblaciones vulnerables como las personas que habitan la calle.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/4.png', text: 'La tesis evalúa el grado de hostilidad presente en los diseños de espacios públicos de los cuatro distritos centrales de la ciudad de San José, analizando cómo estas configuraciones espaciales influyen en las vivencias cotidianas de las personas habitantes de calle y evidencian la relación existente entre la arquitectura pública y quienes la habitan.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/5.png', text: 'El proceso de investigación se sistematiza a través de la construcción de un archivo de arquitectura, que funciona como instrumento de análisis y reflexión crítica. Este archivo integra, en primer lugar, representaciones analíticas de los antecedentes históricos que permiten comprender los procesos urbanos, políticos y sociales que dieron forma al espacio público actual.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/6.png', text: 'El archivo incorpora, en segundo lugar, la evaluación de los espacios públicos según su nivel de hostilidad y, finalmente, propone pautas arquitectónicas orientadas a generar entornos urbanos más inclusivos y sensibles a la diversidad de sus usuarios.' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/7.png', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/8.png', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/9.png', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/10.png', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/11.png', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/12.jpeg', text: '' },
                { src: 'img/6Investigación Espacios públicos hostiles TFG/13.jpeg', text: '' }
            ]
        },
        
    ];

    // ==========================================
    // 2. GENERADOR AUTOMÁTICO DE TARJETAS
    // ==========================================
    function renderProjects() {
        const container = document.getElementById('gridContainer') || document.querySelector('.projects-grid');
        if (!container) return; 

        container.innerHTML = ''; 

        // DETECCIÓN INTELIGENTE DE PÁGINA
        const isHomePage = document.getElementById('proyectos-nuevos');
        
        // CONFIGURACIÓN DE LÍMITES
        const homeLimits = {
            'arquitectura': 2,
            'planimetria': 2,
            'investigacion': 1 // Solo 1 tesis en el home
        };

        const counts = { arquitectura: 0, planimetria: 0, investigacion: 0 };

        projectsData.forEach((p, index) => {
            if (counts[p.category] === undefined) counts[p.category] = 0;

            // Si es Home, usamos el límite. Si es Archivo, mostramos todo (100)
            const currentLimit = isHomePage ? (homeLimits[p.category] || 2) : 100;

            if (counts[p.category] >= currentLimit) return;
            counts[p.category]++;

            const article = document.createElement('article');
            article.className = 'project-card';
            if (index % 2 !== 0) article.classList.add('card-offset');

            article.setAttribute('data-category', p.category);
            article.setAttribute('data-id', p.id);

            // Filtrado inicial (solo arquitectura visible)
            if (p.category !== 'arquitectura') article.style.display = 'none';

            article.innerHTML = `
                <div class="card-image-wrapper">
                    <img alt="${p.title}" class="card-img" src="${p.cover}"/>
                    <div class="hover-floating-card">
                        <div class="hover-header"><span class="hover-year">${p.year}</span><h4 class="hover-title">${p.title}</h4></div>
                        <div class="hover-separator"></div>
                        <p class="hover-desc">${p.shortDesc}</p> 
                        <span class="hover-btn">VER PROYECTO</span> 
                    </div>
                </div> 
                <div class="card-footer">
                    <div><h3 class="card-title">${p.title}</h3><p class="card-category">${p.subtitle}</p></div>
                    <span class="material-icons card-arrow">arrow_outward</span>
                </div>
            `;
            
            // EncodeURI para rutas con espacios
            const imgElement = article.querySelector('.card-img');
            if(imgElement) imgElement.src = encodeURI(p.cover);

            // IMPORTANTE: Al hacer click, abrimos el modal con la data
            article.addEventListener('click', () => openModalWithData(p));
            container.appendChild(article);
        });
    }

    renderProjects(); // EJECUTAR

    // ==========================================
    // 3. SISTEMA DE MODAL CON ZOOM Y ARRASTRE
    // ==========================================
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.modal-close');
    const modalLayout = document.getElementById('modalLayout'); 
    
    const mTitle = document.getElementById('mTitle');
    const mSubtitle = document.getElementById('mSubtitle');
    const mDesc = document.getElementById('mDesc');
    const mYear = document.getElementById('mYear');
    const mType = document.getElementById('mType');
    
    // Contenedores del carrusel
    const carouselContainer = document.querySelector('.carousel-container');
    const track = document.getElementById('mCarouselTrack');
    const dotsContainer = document.getElementById('mIndicators');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    let totalSlides = 0;
    let currentGalleryData = [];

    // --- VARIABLES DE ZOOM Y POSICIÓN ---
    let scale = 1;
    let translateX = 0;
    let translateY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    // Función para aplicar el movimiento y zoom a la imagen
    function updateTransform() {
        const slide = track.children[currentIndex];
        if (slide) {
            slide.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
        }
    }

    // Función para resetear todo al cambiar foto o cerrar
    function resetZoom() {
        scale = 1;
        translateX = 0;
        translateY = 0;
        isDragging = false;
        
        if(carouselContainer) carouselContainer.classList.remove('grabbing');
        
        // Resetear todas las imágenes visualmente
        Array.from(track.children).forEach(slide => {
            slide.style.transform = `translate(0px, 0px) scale(1)`;
        });
    }

    function openModalWithData(data) {
        // Llenar Textos
        if(mTitle) mTitle.textContent = data.title;
        if(mSubtitle) mSubtitle.textContent = data.subtitle;
        if(mYear) mYear.textContent = data.year;
        if(mType) mType.textContent = data.type;

        currentGalleryData = data.gallery;
        
        if (track && dotsContainer) {
            track.innerHTML = '';
            dotsContainer.innerHTML = '';
            
            // --- INYECTAR BOTONES DE ZOOM (Si no existen) ---
            const oldControls = carouselContainer.querySelector('.zoom-controls');
            if(oldControls) oldControls.remove();

            const controls = document.createElement('div');
            controls.className = 'zoom-controls';
            controls.innerHTML = `
                <button class="zoom-btn" id="btnZoomIn" title="Acercar">+</button>
                <button class="zoom-btn" id="btnZoomOut" title="Alejar">−</button>
            `;
            carouselContainer.appendChild(controls);

            // EVENTOS DE LOS BOTONES
            document.getElementById('btnZoomIn').addEventListener('click', (e) => {
                e.stopPropagation();
                if(scale < 5) { // Límite máximo
                    scale += 0.5;
                    updateTransform();
                }
            });
            document.getElementById('btnZoomOut').addEventListener('click', (e) => {
                e.stopPropagation();
                if(scale > 1) {
                    scale -= 0.5;
                    // Si bajamos a 1x, reseteamos posición
                    if(scale <= 1) resetZoom(); 
                    else updateTransform();
                }
            });

            // --- LÓGICA DE ARRASTRE (GRAB & DRAG) ---
            carouselContainer.addEventListener('mousedown', (e) => {
                // Solo permitimos arrastrar si hay zoom (>1)
                if (scale > 1) {
                    isDragging = true;
                    // Guardamos la posición inicial DEL MOUSE menos la posición ACTUAL de la imagen
                    // Esto evita saltos bruscos al volver a agarrar
                    startX = e.clientX - translateX;
                    startY = e.clientY - translateY;
                    
                    carouselContainer.classList.add('grabbing');
                    e.preventDefault(); // Evitar selección
                }
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
                // Nueva posición = Mouse actual - Offset inicial
                translateX = e.clientX - startX;
                translateY = e.clientY - startY;
                updateTransform();
            });

            window.addEventListener('mouseup', () => {
                if(isDragging) {
                    isDragging = false;
                    carouselContainer.classList.remove('grabbing');
                    // NO reseteamos translate, para que se quede ahí.
                }
            });


            // CARGAR IMÁGENES
            currentIndex = 0;
            totalSlides = data.gallery.length;

            data.gallery.forEach((item, index) => {
                const img = document.createElement('img');
                img.src = encodeURI(item.src); // Protección contra espacios en nombres
                img.classList.add('carousel-slide');
                track.appendChild(img);

                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', (e) => {
                    e.stopPropagation();
                    resetZoom(); // Reset al cambiar
                    currentIndex = index;
                    updateCarousel();
                });
                dotsContainer.appendChild(dot);
            });

            resetZoom();
            updateCarousel(); 
        }

        // Mostrar Modal
        if (modal) {
            const overlay = document.querySelector('.modal-overlay');
            if(overlay) overlay.classList.add('active');
            else modal.classList.add('active');
            
            document.body.style.overflow = 'hidden';
            if(cursor) cursor.classList.add('cursor-modal-active');
        }
    }

    function updateCarousel() {
        if(track) {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                if (index === currentIndex) dot.classList.add('active');
                else dot.classList.remove('active');
            });

            // Lógica Texto
            if (currentGalleryData[currentIndex]) {
                const textContent = currentGalleryData[currentIndex].text;
                if (textContent && textContent.trim() !== "") {
                    if(mDesc) {
                        mDesc.style.opacity = 0;
                        setTimeout(() => { mDesc.innerHTML = textContent; mDesc.style.opacity = 1; }, 200);
                    }
                    if(modalLayout) modalLayout.classList.remove('center-mode');
                } else {
                    if(modalLayout) modalLayout.classList.add('center-mode');
                }
            }
        }
    }

    // Botones de navegación (Flechas)
    if (nextBtn) nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (totalSlides > 0) { resetZoom(); currentIndex = (currentIndex + 1) % totalSlides; updateCarousel(); }
    });
    if (prevBtn) prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (totalSlides > 0) { resetZoom(); currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; updateCarousel(); }
    });

    // Cerrar Modal
    function closeModal() {
        const overlay = document.querySelector('.modal-overlay');
        if(overlay) overlay.classList.remove('active');
        if(modal) modal.classList.remove('active');
        resetZoom();
        document.body.style.overflow = 'auto';
        if(cursor) cursor.classList.remove('cursor-modal-active');
    }
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        const overlay = document.querySelector('.modal-overlay');
        if (e.target === overlay || e.target === modal) closeModal();
    });

    // ==========================================
    // 4. TABS (FILTRADO)
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const dynamicBtn = document.getElementById('dynamicBtn');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const newText = btn.getAttribute('data-btn-text');
            if(dynamicBtn) dynamicBtn.textContent = newText + " +";

            const category = btn.getAttribute('data-tab');
            const projectCards = document.querySelectorAll('.project-card');
            
            projectCards.forEach(card => {
                card.classList.remove('fade-in');
                if (card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('fade-in'), 10);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 5. UTILS (Cursor, Preloader, Scroll)
    // ==========================================
    const cursor = document.querySelector('.cursor-light');
    if (cursor) document.addEventListener('mousemove', (e) => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; });

    const preloader = document.getElementById('preloader');
    const progress = document.querySelector('.loader-progress');
    const percentage = document.querySelector('.loader-percentage');
    let load = 0;
    const interval = setInterval(() => {
        load += Math.random() * 10;
        if (load > 100) load = 100;
        if (progress) progress.style.width = `${load}%`;
        if (percentage) percentage.textContent = `${Math.floor(load)}%`;
        if (load === 100) { clearInterval(interval); setTimeout(() => { if(preloader) preloader.classList.add('finish'); }, 500); }
    }, 100);

    const mainHeader = document.getElementById('mainHeader');
    const floatLeft = document.getElementById('floatLeft');
    const floatRight = document.getElementById('floatRight');
    const aboutSection = document.getElementById('about');

    window.addEventListener('scroll', () => {
        if (!aboutSection) return;
        const aboutRect = aboutSection.getBoundingClientRect();
        if (aboutRect.bottom < 50) {
            if(mainHeader) mainHeader.classList.add('hidden');
            if(floatLeft) floatLeft.classList.add('visible');
            if(floatRight) floatRight.classList.add('visible');
        } else {
            if(mainHeader) mainHeader.classList.remove('hidden');
            if(floatLeft) floatLeft.classList.remove('visible');
            if(floatRight) floatRight.classList.remove('visible');
        }
    });

    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => { if (window.scrollY > 500) backToTopBtn.classList.add('visible'); else backToTopBtn.classList.remove('visible'); });
        backToTopBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150; 
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) reveal.classList.add('active'); else reveal.classList.remove('active');
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // ==========================================
    // 6. TABS DE LA SECCIÓN SOBRE MÍ
    // ==========================================
    const aboutTabs = document.querySelectorAll('.about-tab-btn');
    const aboutPanes = document.querySelectorAll('.about-tab-pane');

    if (aboutTabs.length > 0) {
        aboutTabs.forEach(btn => {
            btn.addEventListener('click', () => {
                // 1. Quitar activo de todos los botones
                aboutTabs.forEach(b => b.classList.remove('active'));
                // 2. Activar botón clickeado
                btn.classList.add('active');

                // 3. Ocultar todos los paneles
                aboutPanes.forEach(pane => pane.classList.remove('active'));
                
                // 4. Mostrar el panel correspondiente
                const targetId = btn.getAttribute('data-target');
                const targetPane = document.getElementById(targetId);
                if (targetPane) {
                    targetPane.classList.add('active');
                }
            });
        });
    }
});