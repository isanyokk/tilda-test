const PHONE_BY_CITY = {
    'Москва': '8-800-123-45-67',
    'Санкт-Петербург': '8-800-234-56-78',
    'Краснодар': '8-800-890-12-34',
    'Новосибирск': '8-800-345-67-89',
    'Екатеринбург': '8-800-456-78-90',
    'Казань': '8-800-567-89-01',
    'Нижний Новгород': '8-800-678-90-12',
    'Самара': '8-800-789-01-23',
    'Ростов-на-Дону': '8-800-890-12-34',
    'Уфа': '8-800-901-23-45',
    'Красноярск': '8-800-012-34-56',
    'Владивосток': '8-800-123-45-67',
    'Пермь': '8-800-234-56-78',
    'Челябинск': '8-800-345-67-89',
};
const DEFAULT_PHONE = PHONE_BY_CITY['Москва'];

function setPhoneForCity(city) {
    const phone = PHONE_BY_CITY[city] || DEFAULT_PHONE;
    $('[data-phone]').each(function() {
        if ($(this).is('a')) {
            $(this).text(phone);
            $(this).attr('href', 'tel:' + phone.replace(/[^+\d]/g, ''));
        } else {
            $(this).text(phone);
        }
    });
    const label = city && PHONE_BY_CITY[city] ? city : 'Всем городам РФ';
    $('#cityLabel, #cityLabelFooter').text(label);
    try { localStorage.setItem('userCity', city || ''); } catch(e){}
}

function detectCity() {
    const saved = localStorage.getItem('userCity');
    if (saved && PHONE_BY_CITY[saved]) {
        setPhoneForCity(saved);
        $('#city').val(saved);
        return;
    }

    $.getJSON('http://ip-api.com/json/?lang=ru')
        .done(function(data) {
            const city = data.city;
            if (city && PHONE_BY_CITY[city]) {
                setPhoneForCity(city);
                $('#city').val(city);
            } else {
                setPhoneForCity('');
                $('#city').val('auto');
            }
        })
        .fail(function() {
            setPhoneForCity('');
            $('#city').val('auto');
        });
}

$(function () {
    const $citySelect = $('#city');
    $citySelect.empty();
    $citySelect.append($('<option>', { value: 'auto', text: 'Определить автоматически' }));
    Object.keys(PHONE_BY_CITY).forEach(city => {
        $citySelect.append($('<option>', { value: city, text: city }));
    });

    const $officesList = $("#offices-list");
    $officesList.empty();
    for (const city in PHONE_BY_CITY) {
        $officesList.append(`
            <li>
                <strong>${city}</strong>: <a href="tel:${PHONE_BY_CITY[city]}">${PHONE_BY_CITY[city]}</a>
            </li>
        `);
    }

    setPhoneForCity('');
    detectCity();

    $citySelect.on('change', function() {
        let val = $(this).val();
        if (val === 'auto') {
            detectCity();
        } else {
            setPhoneForCity(val);
        }
    });
});
