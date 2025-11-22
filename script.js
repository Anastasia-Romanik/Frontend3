document.addEventListener("DOMContentLoaded", function () {

    // 1. ГОДИННИК (Зміна теми)
    function applyTimeTheme() {
        const now = new Date();
        const hour = now.getHours();
        if (hour >= 6 && hour < 21) {
            document.body.style.backgroundColor = "#ffffff";
        } else {
            document.body.style.backgroundColor = "#e0e0e0";
        }
    }
    applyTimeTheme();

    // 2. ДРУКАРСЬКА МАШИНКА (Тільки якщо є елемент)
    const typingContainer = document.getElementById('typing-container');
    if (typingContainer) {
        const text = "Вітаємо з прийдешнім святом! Графік роботи: 09:00 - 21:00.";
        typingContainer.style.color = "green";
        typingContainer.style.fontWeight = "bold";
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typingContainer.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        typeWriter();
    }

    // 3. КАРУСЕЛЬ
    const carouselImg = document.getElementById('carousel-img');
    if (carouselImg) {
        const images = [
            "https://cosibella.com.ua/blog/wp-content/uploads/2024/01/1696159883.webp",
            "https://www.gravimed.com.ua/wp-content/uploads/2021/03/chemical-peel.jpg",
            "https://vivatopday.com.ua/wp-content/uploads/2021/07/foto_ideya_makiyazha_na_novyy-god-53.jpg"
        ];
        let idx = 0;
        carouselImg.src = images[0];
        setInterval(() => {
            idx++;
            if (idx >= images.length) idx = 0;
            carouselImg.src = images[idx];
        }, 3000);
    }

    // 4. МОДАЛЬНЕ ВІКНО (ГОЛОВНЕ)
    const serviceLots = document.querySelectorAll('.service-lot');
    const modal = document.querySelector('.modal-overlay'); // Шукаємо по класу
    const modalQuestion = document.getElementById('modal-question');
    const closeModalBtn = document.getElementById('closeModalBtn');
    let timer;

    if (serviceLots.length > 0 && modal) {
        console.log("JS: Знайдено лотів послуг:", serviceLots.length);

        serviceLots.forEach(lot => {
            // Наведення миші
            lot.addEventListener('mouseenter', () => {
                console.log("JS: Мишка наведена, таймер старт...");
                const serviceName = lot.getAttribute('data-name') || "цю послугу";
                
                // ТАЙМЕР НА 2 СЕКУНДИ (2000) ДЛЯ ТЕСТУ!
                // Для здачі змініть 2000 на 40000
                timer = setTimeout(() => {
                    console.log("JS: Час вийшов, показую вікно!");
                    if(modalQuestion) modalQuestion.innerText = `Ви цікавитесь "${serviceName}". У вас є скарги?`;
                    modal.style.display = 'flex';
                }, 40000); 
            });

            // Мишка пішла
            lot.addEventListener('mouseleave', () => {
                console.log("JS: Мишка пішла, таймер стоп.");
                clearTimeout(timer);
            });
        });

        // Закриття вікна
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
        
        // Закриття при кліку на фон
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    } else {
        console.log("JS: Помилка! Не знайдено class='service-lot' або modal-overlay");
    }

    // 5. ТУЛТІП (CONTACT)
    const detailsArea = document.getElementById('details-area');
    const tooltip = document.getElementById('details-tooltip');
    if (detailsArea && tooltip) {
        detailsArea.addEventListener('mouseenter', () => {
            detailsArea.style.backgroundColor = "#ffffffff";
            tooltip.style.display = "block";
        });
        detailsArea.addEventListener('mouseleave', () => {
            detailsArea.style.backgroundColor = "";
            tooltip.style.display = "none";
        });
    }
});