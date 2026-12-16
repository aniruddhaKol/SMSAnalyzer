// Category fields open a themed chooser (emoji, colour, search) in a lightbox instead of Android's plain dropdown.
// The original <select> stays in the form, hidden, so every editor keeps reading and saving it as before.
function categoryAppearance(name) {
    const custom = training.categories.find(c => c.name === name);
    const extra = {
        'Actual expense': { color: '#c0392b', icon: 'emoji:💸' },
        'Duplicate SMS notification': { color: '#8a6845', icon: 'emoji:♊' },
        'Income / credit': { color: '#2e7d32', icon: 'emoji:💰' },
        'Not a transaction': { color: '#7a7a7a', icon: 'emoji:🚫' },
        'Recipient identity': { color: '#6b4a30', icon: 'emoji:🪪' }
    };
    return custom || defaultCategoryEntries().find(c => c.name === name) || extra[name] || { color: '#8a6845', icon: 'category' };
}

function categoryIconHtml(icon) {
    if (!icon) {
        return ic('category');
    }
    if (icon.startsWith('emoji:')) {
        return '<span class="category-emoji" aria-hidden="true">' + esc(icon.slice(6)) + '</span>';
    }
    if (/[^\x00-\x7f]/.test(icon)) {
        return '<span class="category-emoji" aria-hidden="true">' + esc(icon) + '</span>';
    }
    return ic(icon);
}

// A select counts as a category field when most of its options are category names.
function isCategorySelect(select) {
    const names = new Set([...defaultCategoryEntries().map(c => c.name), ...training.categories.map(c => c.name)]);
    const options = [...select.options].filter(o => o.value !== '');
    return options.length >= 4 && options.filter(o => names.has(o.textContent.trim())).length >= options.length * 0.6;
}

function enhanceCategorySelect(select) {
    select.dataset.chooser = '1';
    select.classList.add('category-select-hidden');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-choice-button';
    button.setAttribute('aria-haspopup', 'dialog');
    select.after(button);
    const sync = () => {
        const option = select.selectedOptions[0];
        const name = option ? option.textContent.trim() : 'Choose category';
        const look = categoryAppearance(name);
        button.innerHTML = '<span class="choice-dot" style="background:' + esc(look.color) + '"></span>' + (option ? categoryIconHtml(look.icon) : '') + '<span class="choice-name">' + esc(name) + '</span>' + ic('chevronDown');
        button.disabled = select.disabled;
    };
    sync();
    select.addEventListener('change', sync);
    button.addEventListener('click', () => openCategoryChooser(select));
}

function openCategoryChooser(select) {
    closeCategoryChooser();
    // Its own modal <dialog>, so it sits in the top layer above any open dialog and covers the whole screen.
    const box = document.createElement('dialog');
    box.className = 'category-chooser-overlay';
    box.setAttribute('aria-label', 'Choose category');
    box.style.setProperty('--chrome', getComputedStyle(document.querySelector('#app')).getPropertyValue('--chrome'));
    const tiles = [...select.options].filter(o => o.value !== '' || o.textContent.trim()).map(option => {
        const name = option.textContent.trim();
        const look = categoryAppearance(name);
        return '<button type="button" class="chooser-tile' + (option.selected ? ' selected' : '') + '" data-value="' + esc(option.value) + '" style="--tile:' + esc(look.color) + '" aria-pressed="' + option.selected + '">' + categoryIconHtml(look.icon) + '<span>' + esc(name) + '</span></button>';
    }).join('');
    box.innerHTML = '<div class="category-chooser">'
        + '<div class="chooser-head"><h2>Choose category</h2><button type="button" class="dialog-x bevel" data-chooser-close aria-label="Close"><img class="ic action-icon themed-action-art" src="assets/close-wood.png" alt="" aria-hidden="true"></button></div>'
        + '<input type="search" class="chooser-search" placeholder="Search categories" aria-label="Search categories">'
        + '<div class="chooser-grid">' + tiles + '</div></div>';
    document.body.appendChild(box);
    box.showModal();
    box.addEventListener('cancel', e => {
        e.preventDefault();
        closeCategoryChooser();
    });
    box.addEventListener('click', e => {
        if (e.target === box || e.target.closest('[data-chooser-close]')) {
            closeCategoryChooser();
            return;
        }
        const tile = e.target.closest('.chooser-tile');
        if (!tile) {
            return;
        }
        select.value = tile.dataset.value;
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
        closeCategoryChooser();
    });
    box.querySelector('.chooser-search').addEventListener('input', e => {
        const query = e.target.value.trim().toLowerCase();
        box.querySelectorAll('.chooser-tile').forEach(tile => {
            tile.hidden = !!query && !tile.textContent.toLowerCase().includes(query);
        });
    });
}

function closeCategoryChooser() {
    const box = document.querySelector('.category-chooser-overlay');
    if (box) {
        if (box.open) {
            box.close();
        }
        box.remove();
    }
}

// Any category select that appears (screens, dialogs, editors) is upgraded once; other selects are marked and left alone.
new MutationObserver(() => {
    document.querySelectorAll('select:not([data-chooser])').forEach(select => {
        if (isCategorySelect(select)) {
            enhanceCategorySelect(select);
        } else {
            select.dataset.chooser = '0';
        }
    });
}).observe(document.body, { childList: true, subtree: true });

const chooserBack = window.goBack;
window.goBack = () => {
    if (document.querySelector('.category-chooser-overlay')) {
        closeCategoryChooser();
        return true;
    }
    return chooserBack();
};
