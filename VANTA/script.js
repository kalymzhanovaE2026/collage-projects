document.addEventListener('DOMContentLoaded', () => {
  // ================= 1. ЯЗЫК В ШАПКЕ =================
  const langLinks = document.querySelectorAll('.lang-dropdown a');

  const i18n = {
    en: {
      signupSubtitle: 'Create an account',
      signupUsernamePh: 'Email or Username',
      signupPasswordPh: 'Create Password',
      signupConfirmPh: 'Confirm Password',
      signupSubmit: 'Sign up',
      signupPrompt: 'Already have an account?',
      signupLink: 'Log in!',

      loginSubtitle: 'Log in to your account',
      loginUsernamePh: 'Email or Username',
      loginPasswordPh: 'Password',
      loginSubmit: 'Log in',
      loginPrompt: 'Don’t have an account?',
      loginLink: 'Sign up!',

      errEmpty: 'Please fill in all fields.',
      errUsernameChars: 'Use only English letters, numbers, and @ . _ -',
      errUsernameShort: 'Username must be at least 3 characters long.',
      errEmailInvalid: 'Please enter a valid email address.',
      errPasswordShort: 'Password must be at least 6 characters long.',
      errPasswordMatch: 'Passwords do not match.',
      errLoginInvalid: 'Invalid username/email or password.',

      moveToCart: 'To cart',
      removeBtn: 'Remove',
      deleteBtn: 'Delete',
      emptyCart: 'Your cart is empty',
      checkout: 'Checkout',
      totalAmount: 'Total Amount:',
      placeOrder: 'Place Order',
      paymentSuccess: 'Payment successful!',
      name: 'Name:', email: 'Email:', phone: 'Phone:', profile: 'Profile',
      saveProfile: 'Save profile', savedProfile: 'Profile saved',
      favoritesTitle: 'Favorites', cartTitle: 'Cart', logout: 'Log Out',
      myFavorites: 'My Favorites', myCart: 'My Cart',
      categoryClothing: 'Clothings', categoryBeauty: 'Beauty', categoryAccessories: 'Accessories',
      checkoutAddress: 'District, street, house number, entrance, apartment, floor'
    },
    ru: {
      signupSubtitle: 'Создать аккаунт',
      signupUsernamePh: 'Email или имя пользователя',
      signupPasswordPh: 'Придумайте пароль',
      signupConfirmPh: 'Повторите пароль',
      signupSubmit: 'Зарегистрироваться',
      signupPrompt: 'Уже есть аккаунт?',
      signupLink: 'Войти!',

      loginSubtitle: 'Войти в аккаунт',
      loginUsernamePh: 'Email или имя пользователя',
      loginPasswordPh: 'Пароль',
      loginSubmit: 'Войти',
      loginPrompt: 'Нет аккаунта?',
      loginLink: 'Создать!',

      errEmpty: 'Пожалуйста, заполните все поля.',
      errUsernameChars: 'Разрешены только английские буквы, цифры и @ . _ -',
      errUsernameShort: 'Имя пользователя должно быть не короче 3 символов.',
      errEmailInvalid: 'Введите корректный email адрес.',
      errPasswordShort: 'Пароль должен содержать минимум 6 символов.',
      errPasswordMatch: 'Пароли не совпадают.',
      errLoginInvalid: 'Неверный логин/email или пароль.',

      moveToCart: 'В корзину',
      removeBtn: 'Убрать',
      deleteBtn: 'Удалить',
      emptyCart: 'Корзина пуста',
      checkout: 'Оформить заказ',
      totalAmount: 'Итого:',
      placeOrder: 'Оформить заказ',
      paymentSuccess: 'Оплата прошла успешно!',
      name: 'Имя:', email: 'Email:', phone: 'Телефон:', profile: 'Профиль',
      saveProfile: 'Сохранить профиль', savedProfile: 'Профиль сохранён',
      favoritesTitle: 'Избранное', cartTitle: 'Корзина', logout: 'Выйти',
      myFavorites: 'Избранное', myCart: 'Моя корзина',
      categoryClothing: 'Одежда', categoryBeauty: 'Красота', categoryAccessories: 'Аксессуары',
      checkoutAddress: 'Район, улица, номер дома, подъезд, квартира, этаж'
    }
  };

  let currentLang = localStorage.getItem('vanta_lang') || 'en';

  const productNamesRu = {
    'White T-Shirt':'Белая футболка',
    'Black Dress':'Чёрное платье',
    'White Sweater':'Белый свитер',
    'Black Off-Shoulder Top':'Чёрный топ с открытыми плечами',
    'Crystal Necklace':'Ожерелье с кристаллами',
    'Cute hair clips':'Милые заколки для волос',
    'Duo Braslets':'Парные браслеты',
    'White hand bag':'Белая сумочка',
    'Gloss Vivienne Sabo':'Блеск для губ Vivienne Sabo',
    'Foam Cleanser P:rem':'Пенка для умывания P:rem',
    'Powder Sen Sulu':'Пудра Sen Sulu',
    'Toner Anua':'Тонер Anua'
  };

  function productName(item) {
    const english = item.titleEn || item.title || '';
    if (currentLang !== 'ru') return english;
    return productNamesRu[english] || item.title || english;
  }

  function applyLanguage(lang) {
    currentLang = i18n[lang] ? lang : 'en';
    localStorage.setItem('vanta_lang', currentLang);
    const t = i18n[currentLang];

    // Translate shared page labels and text nodes while keeping product names intact.
    const pageText = currentLang === 'ru' ? {
      'Cart':t.cartTitle,'Favorites':t.favoritesTitle,'Profile':t.profile,'Checkout':'Оформление заказа',
      'Your cart is empty':t.emptyCart,'No favorites yet ♥':'Пока нет избранного ♥',
      'Total Amount:':t.totalAmount,'Place Order':t.placeOrder,
      'Name:':t.name,'Email:':t.email,'Phone:':t.phone,'My Favorites':t.myFavorites,'My Cart':t.myCart,
      'Log Out':t.logout,'Save profile':t.saveProfile,'Clothings':t.categoryClothing,
      'Beauty':t.categoryBeauty,'Accessories':t.categoryAccessories,
      'Clothing':'Одежда','Beauty&Care':'Красота и уход',
      'Payment successful!':t.paymentSuccess,'Language':'Язык','Cart':'Корзина',
      'Favorites':'Избранное','Profile':'Профиль'
    } : {
      'Корзина':t.cartTitle,'Избранное':t.favoritesTitle,'Профиль':t.profile,'Оформление заказа':t.checkout,
      'Корзина пуста':t.emptyCart,'Пока нет избранного ♥':'No favorites yet ♥','Итого:':t.totalAmount,
      'Оформить заказ':t.placeOrder,'Имя:':t.name,'Телефон:':t.phone,'Моя корзина':t.myCart,
      'Выйти':t.logout,'Сохранить профиль':t.saveProfile,'Одежда':t.categoryClothing,
      'Красота':t.categoryBeauty,'Аксессуары':t.categoryAccessories,
      'Красота и уход':'Beauty&Care','Язык':'Language','Оформление заказа':'Checkout',
      'Итого:':'Total Amount:','Оформить заказ':'Place Order','No favorites yet ♥':'No favorites yet ♥',
      'Оплата прошла успешно!':'Payment successful!','Beauty&Care':'Beauty&Care',
      'Профиль сохранён':'Profile saved'
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.nodeValue.trim();
      if (pageText[value]) node.nodeValue = node.nodeValue.replace(value, pageText[value]);
    }
    document.querySelectorAll('.checkout-address-input').forEach(el => el.placeholder = t.checkoutAddress);
    document.querySelectorAll('.profile-phone-input').forEach(el => {
      el.placeholder = currentLang === 'ru' ? '+7 (___) ___-__-__' : '+1 (___) ___-____';
      el.setAttribute('aria-label', currentLang === 'ru' ? 'Номер телефона' : 'Phone number');
    });
    document.querySelectorAll('[title="Cart"], [aria-label="Cart"]').forEach(el => {
      el.title = currentLang === 'ru' ? 'Корзина' : 'Cart';
      el.setAttribute('aria-label', el.title);
    });
    document.querySelectorAll('[title="Favorites"]').forEach(el => el.title = currentLang === 'ru' ? 'Избранное' : 'Favorites');
    document.querySelectorAll('[title="Profile"]').forEach(el => el.title = currentLang === 'ru' ? 'Профиль' : 'Profile');
    document.querySelectorAll('.cart-add-label[title], [title="В корзину"]').forEach(el => {
      el.title = currentLang === 'ru' ? 'В корзину' : 'Add to cart';
    });
    document.querySelectorAll('.lang-dropdown a').forEach(el => el.setAttribute('aria-current', el.dataset.lang === currentLang ? 'true' : 'false'));
    document.documentElement.lang = currentLang;

    const signupSubtitle = document.getElementById('signup-subtitle');
    if (signupSubtitle) signupSubtitle.textContent = t.signupSubtitle;

    const suUser = document.getElementById('username');
    const suPass = document.getElementById('password');
    const suConfirm = document.getElementById('confirm_password');
    if (suUser) suUser.placeholder = t.signupUsernamePh;
    if (suPass) suPass.placeholder = t.signupPasswordPh;
    if (suConfirm) suConfirm.placeholder = t.signupConfirmPh;

    const signupBtn = document.getElementById('signup-submit-btn');
    if (signupBtn) signupBtn.textContent = t.signupSubmit;

    const loginSubtitle = document.getElementById('login-subtitle');
    if (loginSubtitle) loginSubtitle.textContent = t.loginSubtitle;

    const loginUser = document.getElementById('login-username');
    if (loginUser) loginUser.placeholder = t.loginUsernamePh;

    const loginPass = document.getElementById('login-password');
    if (loginPass) loginPass.placeholder = t.loginPasswordPh;

    const loginSubmitBtn = document.getElementById('login-submit-btn');
    if (loginSubmitBtn) loginSubmitBtn.textContent = t.loginSubmit;

    const isSignupPage = Boolean(document.getElementById('signup-form'));

    const loginPrompt = document.getElementById('login-prompt');
    if (loginPrompt) {
      loginPrompt.textContent = isSignupPage ? t.signupPrompt : t.loginPrompt;
    }

    const loginLink = document.getElementById('login-link');
    if (loginLink) {
      loginLink.textContent = isSignupPage ? t.signupLink : t.loginLink;
    }

    const signupPrompt = document.getElementById('signup-prompt');
    if (signupPrompt) signupPrompt.textContent = t.loginPrompt;

    const signupLink = document.getElementById('signup-link');
    if (signupLink) signupLink.textContent = t.loginLink;
  }

  langLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const selected =
        link.getAttribute('data-lang') ||
        (link.textContent.trim().toLowerCase().startsWith('рус') ? 'ru' : 'en');
      applyLanguage(selected);
      if (typeof renderFavorites === 'function') renderFavorites();
      if (typeof renderCart === 'function') renderCart();
      if (typeof renderCheckout === 'function') renderCheckout();
      translateCatalogTitles();
    });
  });

  applyLanguage(currentLang);

  document.querySelectorAll('.back-arrow-btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const fallback = button.getAttribute('href') || 'categories.html';
      let hasLocalReferrer = false;
      try { hasLocalReferrer = Boolean(document.referrer && new URL(document.referrer).origin === location.origin); } catch (_) {}
      if (hasLocalReferrer && history.length > 1) { event.preventDefault(); history.back(); }
      else if (fallback === '#') event.preventDefault();
    });
  });

  // ================= 2. РЕГИСТРАЦИЯ (#signup-form) =================
  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm_password');
    const errorBox = document.getElementById('form-error');

    function showError(msg) {
      if (!errorBox) return;
      errorBox.textContent = msg;
      errorBox.style.display = 'block';
    }

    function clearError() {
      if (!errorBox) return;
      errorBox.textContent = '';
      errorBox.style.display = 'none';
    }

    [usernameInput, passwordInput, confirmInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        if (
          confirmInput &&
          passwordInput &&
          confirmInput.value &&
          passwordInput.value !== confirmInput.value
        ) {
          showError(i18n[currentLang].errPasswordMatch);
        } else {
          clearError();
        }
      });
    });

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = i18n[currentLang];

      const usernameVal = usernameInput.value.trim();
      const passwordVal = passwordInput.value;
      const confirmVal = confirmInput.value;

      if (!usernameVal || !passwordVal || !confirmVal) {
        showError(t.errEmpty);
        return;
      }

      if (usernameVal.length < 3) {
        showError(t.errUsernameShort);
        usernameInput.focus();
        return;
      }

      if (!/^[A-Za-z0-9@._-]+$/.test(usernameVal)) {
        showError(t.errUsernameChars);
        usernameInput.focus();
        return;
      }

      if (usernameVal.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(usernameVal)) {
        showError(t.errEmailInvalid);
        usernameInput.focus();
        return;
      }

      if (passwordVal.length < 6) {
        showError(t.errPasswordShort);
        passwordInput.focus();
        return;
      }

      if (passwordVal !== confirmVal) {
        showError(t.errPasswordMatch);
        confirmInput.focus();
        return;
      }

      clearError();

      const isEmail = usernameVal.includes('@');
      const userData = {
        username: isEmail ? usernameVal.split('@')[0] : usernameVal,
        email: isEmail ? usernameVal : `${usernameVal}@vanta.kz`,
        password: passwordVal,
        isLoggedIn: true
      };

      localStorage.setItem('vanta_user', JSON.stringify(userData));
      window.location.href = 'categories.html';
    });

  }

  // ================= 3. ВХОД (#login-form) =================
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    const loginUserInput =
      document.getElementById('login-username') || loginForm.querySelector('input[name="username"]');
    const loginPassInput =
      document.getElementById('login-password') || loginForm.querySelector('input[name="password"]');
    const loginErrorBox = document.getElementById('form-error');

    function showLoginError(msg) {
      if (!loginErrorBox) return;
      loginErrorBox.textContent = msg;
      loginErrorBox.style.display = 'block';
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = i18n[currentLang];
      const loginVal = loginUserInput.value.trim();
      const passVal = loginPassInput.value;

      if (!loginVal || !passVal) {
        showLoginError(t.errEmpty);
        return;
      }

      const savedUser = JSON.parse(localStorage.getItem('vanta_user') || 'null');
      if (savedUser && savedUser.password) {
        const matchesUser = loginVal === savedUser.username || loginVal === savedUser.email;
        if (!matchesUser || passVal !== savedUser.password) {
          showLoginError(t.errLoginInvalid);
          return;
        }
        savedUser.isLoggedIn = true;
        localStorage.setItem('vanta_user', JSON.stringify(savedUser));
      } else {
        localStorage.setItem(
          'vanta_user',
          JSON.stringify({
            username: loginVal.includes('@') ? loginVal.split('@')[0] : loginVal,
            email: loginVal.includes('@') ? loginVal : `${loginVal}@vanta.kz`,
            password: passVal,
            isLoggedIn: true
          })
        );
      }

      window.location.href = 'categories.html';
    });

  }

  // ================= ОБЩИЕ ХЕЛПЕРЫ ДЛЯ ТОВАРОВ =================
  function getStorageList(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (err) {
      return [];
    }
  }

  function setStorageList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
  }

  function parsePriceNumber(priceText) {
    const cleaned = String(priceText || '').replace(/[^\d]/g, '');
    return cleaned ? Number(cleaned) : 0;
  }

  function formatKZT(amount) {
    return `${Number(amount || 0).toLocaleString('ru-RU')} ₸`;
  }

  function normalizeImagePath(rawPath) {
    const cleaned = String(rawPath || '').trim();
    if (!cleaned) return '';
    if (cleaned.startsWith('images/') || cleaned.startsWith('./images/') || cleaned.startsWith('http')) {
      return cleaned.replace(/^\.\//, '');
    }
    return `images/${cleaned}`;
  }

  function flashCartIcon(labelEl) {
    if (!labelEl) return;
    labelEl.style.color = '#000000';
    labelEl.style.transform = 'scale(1.25)';
    setTimeout(() => {
      labelEl.style.color = '';
      labelEl.style.transform = '';
    }, 350);
  }

  function addItemToCart(product, labelEl) {
    const cart = getStorageList('vanta_cart');
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty = Number(existing.qty || 1) + 1;
      existing.titleEn = product.titleEn || product.title;
      if (!existing.price && product.price) {
        existing.price = product.price;
      }
    } else {
      cart.push({ ...product, titleEn: product.titleEn || product.title, qty: 1 });
    }
    setStorageList('vanta_cart', cart);
    flashCartIcon(labelEl);
  }

  function toggleFavoriteItem(product) {
    const favorites = getStorageList('vanta_favorites');
    const idx = favorites.findIndex((item) => item.id === product.id);
    if (idx >= 0) {
      favorites.splice(idx, 1);
      setStorageList('vanta_favorites', favorites);
      return false;
    }
    favorites.push(product);
    setStorageList('vanta_favorites', favorites);
    return true;
  }

  // ================= 4. ИЗБРАННОЕ И КОРЗИНА В КАТАЛОГАХ =================
  function getProductFromCard(card, index) {
    const pagePrefix = (window.location.pathname.split('/').pop() || 'catalog').replace(
      /\.html$/i,
      ''
    );
    const titleEl = card.querySelector(
      '.card-title-text, .product-title, .item-name, h3, h4'
    );
    const priceEl = card.querySelector('.product-price, .item-price, .price');
    const imgEl = card.querySelector('img');

    const title = (titleEl ? titleEl.textContent : `VANTA Item ${index + 1}`).trim();
    const attrPrice = card.getAttribute('data-price');
    const priceText = priceEl
      ? priceEl.textContent.trim()
      : attrPrice
      ? formatKZT(Number(attrPrice))
      : '0 ₸';
    const price = attrPrice ? Number(attrPrice) : parsePriceNumber(priceText);

    const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
    const dataImg = card.getAttribute('data-image') || '';
    const image = normalizeImagePath(imgSrc || dataImg);

    const slug = title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-');
    const id = card.getAttribute('data-id') || `${pagePrefix}-${index + 1}-${slug}`;

    const canonicalTitle = titleEl ? (titleEl.dataset.titleEn || title) : title;
    return { id, title: canonicalTitle, titleEn: canonicalTitle, price, priceText, image };
  }

  const isFavoritesPage = Boolean(
    document.getElementById('favorites-list') ||
      document.querySelector('.favorites-list, .favorites-grid, .wishlist-container')
  );

  const isCartPage = Boolean(
    document.getElementById('cart-list') ||
      document.querySelector('.cart-list, .cart-items, .checkout-items-list')
  );

  const isCheckoutPage = Boolean(
    document.getElementById('checkout-items') ||
      document.querySelector('.checkout-list, .checkout-items')
  );

  const productCards = document.querySelectorAll(
    '.cart-card, .product-card, .catalog-card, .item-card'
  );

  if (productCards.length > 0 && !isFavoritesPage && !isCartPage && !isCheckoutPage) {
    let favorites = getStorageList('vanta_favorites');

    productCards.forEach((card, index) => {
      const product = getProductFromCard(card, index);
      card.setAttribute('data-product-id', product.id);
      const productTitle = card.querySelector('.card-title-text, .product-title, .item-name, h3, h4');
      if (productTitle && !productTitle.dataset.titleEn) productTitle.dataset.titleEn = product.title;

      const favCheckbox = card.querySelector('.fav-checkbox');
      const favLabel = card.querySelector('.fav-heart-label');
      const favBtn =
        favCheckbox || card.querySelector('.fav-btn, .favorite-btn, [data-action="favorite"]');

      const cartCheckbox = card.querySelector('.cart-checkbox');
      const cartLabel = card.querySelector('.cart-add-label');
      const cartBtn =
        cartCheckbox || card.querySelector('.cart-btn, .add-to-cart-btn, [data-action="cart"]');

      const isInitiallyFav = favorites.some((item) => item.id === product.id);
      if (favCheckbox) {
        favCheckbox.checked = isInitiallyFav;
      }
      if (favLabel && isInitiallyFav) {
        favLabel.classList.add('active', 'is-active');
      }
      if (favBtn && !favCheckbox && isInitiallyFav) {
        favBtn.classList.add('active', 'is-active');
      }

      if (favCheckbox) {
        favCheckbox.addEventListener('change', () => {
          favorites = getStorageList('vanta_favorites');
          const existsIndex = favorites.findIndex((item) => item.id === product.id);

          if (favCheckbox.checked) {
            if (existsIndex === -1) {
              favorites.push(product);
            }
            if (favLabel) favLabel.classList.add('active', 'is-active');
          } else {
            if (existsIndex >= 0) {
              favorites.splice(existsIndex, 1);
            }
            if (favLabel) favLabel.classList.remove('active', 'is-active');
          }

          setStorageList('vanta_favorites', favorites);
        });
      } else if (favLabel) {
        favLabel.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const nowFav = toggleFavoriteItem(product);
          favLabel.classList.toggle('active', nowFav);
          favLabel.classList.toggle('is-active', nowFav);
        });
      } else if (favBtn) {
        favBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const nowFav = toggleFavoriteItem(product);
          favBtn.classList.toggle('active', nowFav);
          favBtn.classList.toggle('is-active', nowFav);
        });
      }

      if (cartCheckbox) {
        cartCheckbox.addEventListener('change', () => {
          if (cartCheckbox.checked) {
            addItemToCart(product, cartLabel);
            setTimeout(() => {
              cartCheckbox.checked = false;
            }, 250);
          }
        });
      } else if (cartLabel) {
        cartLabel.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          addItemToCart(product, cartLabel);
        });
      } else if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          addItemToCart(product, cartBtn);
        });
      }
    });
  }

  function translateCatalogTitles() {
    document.querySelectorAll('.cart-card:not(#cart-list .cart-card):not(#favorites-list .cart-card) .card-title-text, .product-card .product-title').forEach((titleEl) => {
      const english = titleEl.dataset.titleEn || titleEl.textContent.trim();
      titleEl.dataset.titleEn = english;
      titleEl.textContent = currentLang === 'ru' ? (productNamesRu[english] || english) : english;
      const image = titleEl.closest('.cart-card, .product-card')?.querySelector('img');
      if (image) image.alt = currentLang === 'ru' ? (productNamesRu[english] || english) : english;
    });
  }
  translateCatalogTitles();

  // ================= 5. СТРАНИЦА ИЗБРАННОГО (favorites.html) =================
  const favContainer =
    document.getElementById('favorites-list') ||
    document.querySelector('.favorites-list, .favorites-grid, .wishlist-container');

  let renderFavorites = null;
  if (favContainer) {
    const emptyFavEl =
      document.getElementById('favorites-empty') || document.querySelector('.empty-favorites');

    renderFavorites = function () {
      const t = i18n[currentLang];
      const favorites = getStorageList('vanta_favorites');
      favContainer.innerHTML = '';

      if (favorites.length === 0) {
        if (emptyFavEl) emptyFavEl.style.display = 'block';
        return;
      }

      if (emptyFavEl) emptyFavEl.style.display = 'none';

      favorites.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'cart-card favorite-item';
        card.setAttribute('data-id', item.id);

        const fixedImg = normalizeImagePath(item.image);
        const favInputId = `fav-page-heart-${idx}-${String(item.id).replace(/[^a-zA-Z0-9_-]/g, '')}`;
        const cartInputId = `fav-page-cart-${idx}-${String(item.id).replace(/[^a-zA-Z0-9_-]/g, '')}`;

        card.innerHTML = `
          <input type="checkbox" id="${favInputId}" class="fav-checkbox" checked>
          <label for="${favInputId}" class="fav-heart-label active is-active" title="${t.removeBtn}">♥</label>

          <input type="checkbox" id="${cartInputId}" class="cart-checkbox">
          <label for="${cartInputId}" class="cart-add-label" title="${t.moveToCart}">
            <svg viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </label>

          <div class="card-line"></div>
          <div class="t-shirt-center"></div>
          <div class="card-title-text">${productName(item)}</div>
        `;

        const imgHolder = card.querySelector('.t-shirt-center');
        if (fixedImg && imgHolder) {
          const img = document.createElement('img');
          img.src = fixedImg;
          img.alt = productName(item);
          img.className = 'card-product-img';
          img.onerror = () => {
            img.remove();
          };
          imgHolder.appendChild(img);
        }

        favContainer.appendChild(card);

        const heartCheckbox = card.querySelector(`#${favInputId}`);
        if (heartCheckbox) {
          heartCheckbox.addEventListener('change', () => {
            if (!heartCheckbox.checked) {
              const updated = getStorageList('vanta_favorites').filter(
                (favItem) => favItem.id !== item.id
              );
              setStorageList('vanta_favorites', updated);
              renderFavorites();
            }
          });
        }

        const cartCheckbox = card.querySelector(`#${cartInputId}`);
        const cartLabel = card.querySelector(`label[for="${cartInputId}"]`);
        if (cartCheckbox) {
          cartCheckbox.addEventListener('change', () => {
            if (cartCheckbox.checked) {
              addItemToCart(item, cartLabel);
              setTimeout(() => {
                cartCheckbox.checked = false;
              }, 250);
            }
          });
        }
      });
    };

    renderFavorites();
  }

  // ================= 6. СТРАНИЦА КОРЗИНЫ (cart.html) =================
  const cartContainer =
    document.getElementById('cart-list') ||
    document.querySelector('.cart-list, .cart-items, .checkout-items-list');

  let renderCart = null;
  if (cartContainer) {
    const emptyCartEl =
      document.getElementById('cart-empty') || document.querySelector('.empty-cart');
    const checkoutWrap = document.getElementById('cart-checkout-wrap');
    const cartTotalWrap = document.getElementById('cart-total-wrap');
    const cartTotalAmount = document.getElementById('cart-total-amount');

    renderCart = function () {
      const t = i18n[currentLang];
      const cart = getStorageList('vanta_cart');
      const favorites = getStorageList('vanta_favorites');
      cartContainer.innerHTML = '';
      let totalSum = 0;

      if (cart.length === 0) {
        if (emptyCartEl) emptyCartEl.style.display = 'block';
        if (checkoutWrap) checkoutWrap.style.display = 'none';
        if (cartTotalWrap) cartTotalWrap.style.display = 'none';
        return;
      }

      if (emptyCartEl) emptyCartEl.style.display = 'none';
      if (checkoutWrap) checkoutWrap.style.display = '';
      if (cartTotalWrap) cartTotalWrap.style.display = 'flex';

      cart.forEach((item, idx) => {
        const qty = Number(item.qty || 1);
        const lineTotal = Number(item.price || parsePriceNumber(item.priceText) || 0) * qty;
        totalSum += lineTotal;
        const isFav = favorites.some((f) => f.id === item.id);
        const favInputId = `cart-page-fav-${idx}-${String(item.id).replace(/[^a-zA-Z0-9_-]/g, '')}`;
        const fixedImg = normalizeImagePath(item.image);

        const card = document.createElement('div');
        card.className = 'cart-card';
        card.setAttribute('data-id', item.id);

        card.innerHTML = `
          <button type="button" class="card-remove-btn" title="${t.deleteBtn}">✕</button>
          <input type="checkbox" id="${favInputId}" class="fav-checkbox" ${isFav ? 'checked' : ''}>
          <label for="${favInputId}" class="fav-heart-label ${isFav ? 'active is-active' : ''}">♥</label>
          <div class="card-line"></div>
          <div class="t-shirt-center"></div>
          ${qty > 1 ? `<span class="cart-qty-badge">×${qty}</span>` : ''}
          <div class="card-title-text">${productName(item)}</div>
          <div class="cart-item-price">${formatKZT(lineTotal)}</div>
        `;

        const imgHolder = card.querySelector('.t-shirt-center');
        if (fixedImg && imgHolder) {
          const img = document.createElement('img');
          img.src = fixedImg;
          img.alt = productName(item);
          img.className = 'card-product-img';
          img.onerror = () => {
            img.remove();
          };
          imgHolder.appendChild(img);
        }

        cartContainer.appendChild(card);

        const removeBtn = card.querySelector('.card-remove-btn');
        if (removeBtn) {
          removeBtn.addEventListener('click', () => {
            const updated = getStorageList('vanta_cart').filter((c) => c.id !== item.id);
            setStorageList('vanta_cart', updated);
            renderCart();
          });
        }

        const favCheckbox = card.querySelector(`#${favInputId}`);
        const favLabel = card.querySelector(`label[for="${favInputId}"]`);
        if (favCheckbox) {
          favCheckbox.addEventListener('change', () => {
            const nowFav = toggleFavoriteItem(item);
            if (favLabel) {
              favLabel.classList.toggle('active', nowFav);
              favLabel.classList.toggle('is-active', nowFav);
            }
          });
        }
      });

      if (cartTotalAmount) cartTotalAmount.textContent = formatKZT(totalSum);
    };

    renderCart();
  }

  // ================= 7. СТРАНИЦА ОФОРМЛЕНИЯ ЗАКАЗА (checkout.html) =================
  const checkoutContainer =
    document.getElementById('checkout-items') ||
    document.querySelector('.checkout-list, .checkout-items');

  let renderCheckout = null;
  if (checkoutContainer) {
    const t = i18n[currentLang];
    const totalAmountEl =
      document.getElementById('checkout-total') ||
      document.querySelector('.total-amount, .checkout-total, #cart-total');
    const placeOrderBtn =
      document.getElementById('place-order-btn') ||
      document.querySelector('.checkout-submit-btn, .place-order-btn');
    const addressInput =
      document.getElementById('checkout-address') ||
      document.querySelector('.checkout-address-input, input[type="text"]');

    renderCheckout = function () {
      const cart = getStorageList('vanta_cart');
      checkoutContainer.innerHTML = '';

      let totalSum = 0;

      cart.forEach((item) => {
        const qty = Number(item.qty || 1);
        const unitPrice = Number(item.price || parsePriceNumber(item.priceText) || 0);
        const lineSum = unitPrice * qty;
        totalSum += lineSum;

        const fixedImg = normalizeImagePath(item.image);
        const translatedTitle = productName(item);
        const titleLabel = qty > 1 ? `${translatedTitle} (×${qty})` : translatedTitle;

        const row = document.createElement('div');
        row.className = 'checkout-item-row';
        row.setAttribute('data-id', item.id);
        row.style.cssText =
          'display:flex;align-items:center;justify-content:space-between;gap:14px;background:#ffffff;border:3px solid #000000;border-radius:36px;padding:12px 20px;margin-bottom:16px;';

        row.innerHTML = `
          <div style="display:flex;align-items:center;gap:14px;min-width:0;">
            <div class="checkout-thumb" style="width:46px;height:46px;border:2px solid #000000;border-radius:12px;overflow:hidden;background:#ececec;display:flex;align-items:center;justify-content:center;flex-shrink:0;"></div>
            <span class="checkout-item-title" style="font-family:'Caveat',cursive;font-size:28px;font-weight:700;color:#000000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${titleLabel}</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-shrink:0;">
            <span class="checkout-item-price" style="font-family:'Comfortaa',sans-serif;font-size:15px;font-weight:700;color:#000000;">${formatKZT(lineSum)}</span>
            <button type="button" class="checkout-remove-btn" title="${t.deleteBtn}" style="width:32px;height:32px;border-radius:50%;border:2.5px solid #000000;background:#ffffff;color:#000000;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>
          </div>
        `;

        const thumbHolder = row.querySelector('.checkout-thumb');
        if (fixedImg && thumbHolder) {
          const img = document.createElement('img');
          img.src = fixedImg;
          img.alt = productName(item);
          img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
          img.onerror = () => {
            img.remove();
          };
          thumbHolder.appendChild(img);
        }

        checkoutContainer.appendChild(row);

        const removeBtn = row.querySelector('.checkout-remove-btn');
        if (removeBtn) {
          removeBtn.addEventListener('click', () => {
            const updated = getStorageList('vanta_cart').filter((c) => c.id !== item.id);
            setStorageList('vanta_cart', updated);
            renderCheckout();
          });
        }
      });

      if (totalAmountEl) {
        totalAmountEl.textContent = formatKZT(totalSum);
      }
    };

    const checkoutForm = document.getElementById('checkout-form');
    const successToast = document.getElementById('order-success');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cart = getStorageList('vanta_cart');
        if (!cart.length || (addressInput && !addressInput.value.trim())) return;
        setStorageList('vanta_cart', []);
        renderCheckout();
        if (successToast) {
          successToast.classList.add('is-visible');
          const successText = successToast.querySelector('span:last-child');
          if (successText) successText.textContent = i18n[currentLang].paymentSuccess;
          window.setTimeout(() => successToast.classList.remove('is-visible'), 4500);
        }
      });
    } else if (placeOrderBtn) {
      placeOrderBtn.addEventListener('click', (e) => e.preventDefault());
    }

    renderCheckout();
  }

  // ================= PROFILE AND SIGN OUT =================
  const profileName = document.getElementById('profile-name');
  if (profileName) {
    let account = {};
    try { account = JSON.parse(localStorage.getItem('vanta_user') || '{}') || {}; } catch (_) {}
    profileName.textContent = account.username || 'Vanta User';
    const email = document.getElementById('profile-email');
    const phone = document.getElementById('profile-phone');
    if (email) email.textContent = account.email || '—';
    if (phone) phone.value = account.phone || '';
    const save = document.getElementById('profile-save');
    if (save) save.addEventListener('click', () => {
      account.phone = phone ? phone.value.trim() : '';
      localStorage.setItem('vanta_user', JSON.stringify(account));
      const notice = document.getElementById('profile-saved');
      if (notice) notice.textContent = i18n[currentLang].savedProfile;
    });
    const logout = document.getElementById('logout-btn');
    if (logout) logout.addEventListener('click', () => {
      try { account.isLoggedIn = false; localStorage.setItem('vanta_user', JSON.stringify(account)); } catch (_) {}
      window.location.href = 'login.html';
    });
  }
});
