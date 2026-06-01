/* =========================================================================
   QUANH THUẦN BÁN SIÊU XE - MODERN CORE LOGIC ENGINE (script.js)
   ========================================================================= */

let allProducts = []; 
let cart = [];

// KHAI BÁO CỔNG KẾT NỐI API WORKFLOW DIFY TRỰC TIẾP TỪ MÁY CHỦ
const DIFY_API_KEY = 'DÁN_MÃ_API_KEY_CỦA_NGÀI_VÀO_ĐÂY'; 
const DIFY_API_URL = 'https://api.dify.ai/v1/chat-messages';

function generate100Products() {
    const categories = ['sedan', 'suv', 'dien', 'ban-tai', 'sport'];
    const brands = {
        'sedan': ['Toyota Vios', 'Hyundai Accent', 'Honda City', 'Mazda 3', 'Toyota Camry', 'Mercedes C200', 'BMW 320i', 'Audi A4', 'Kia K3', 'Honda Accord'],
        'suv': ['Mazda CX-5', 'Honda CR-V', 'Hyundai SantaFe', 'Toyota Fortuner', 'Ford Everest', 'Kia Sorento', 'Mitsubishi Outlander', 'Hyundai Tucson', 'Kia Sportage', 'Toyota Cross'],
        'dien': ['VinFast VF8', 'VinFast VF3', 'Tesla Model 3', 'Porsche Taycan', 'Hyundai Ioniq 5', 'VinFast VF7', 'Tesla Model Y', 'Kia EV6', 'Audi e-tron', 'VinFast VF9'],
        'ban-tai': ['Ford Ranger Wildtrak', 'Ford Ranger Raptor', 'Toyota Hilux', 'Mitsubishi Triton', 'RAM 1500', 'Nissan Navara', 'Isuzu d-Max', 'Mazda BT-50', 'Ford F-150', 'Jeep Gladiator'],
        'sport': ['Porsche 911', 'Lamborghini Aventador', 'Ferrari 488', 'McLaren 720S', 'Mercedes-AMG GT R', 'Audi R8', 'Nissan GT-R', 'Aston Martin DB11', 'Chevrolet Corvette', 'Ford Mustang']
    };
    const images = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80'
    ];
    
    const colorList = ['Đen Onyx (Onyx Black)', 'Trắng Ngọc Trai (Pearl White)', 'Đỏ Corsa (Rosso Corsa)', 'Xám Xi Măng (Nardo Grey)', 'Vàng Kim (Champagne Gold)'];

    let idCounter = 1;
    categories.forEach(cate => {
        for (let i = 1; i <= 20; i++) {
            const brandIndex = (i - 1) % 10; 
            const brandName = brands[cate][brandIndex];
            const basePrice = cate === 'sport' ? 4000 + (i * 700) : 500 + (i * 90);
            
            const isNew = i % 2 === 0; 
            const mileage = isNew ? '0 km' : `${(Math.floor(Math.random() * 40) + 5)}.${Math.floor(Math.random() * 900) + 100} km`;

            allProducts.push({
                id: idCounter, 
                name: `${brandName} Executive Edition`, 
                cate: cate, 
                price: basePrice, 
                origin_price: Math.round(basePrice * 1.15),
                status: isNew ? 'moi' : 'cu', 
                color: colorList[i % colorList.length], 
                mileage: mileage,                       
                sold: i + 2, 
                img: images[(idCounter - 1) % images.length],
                specs: { engine: cate === 'dien' ? 'Thuần Điện 100%' : `${2.0 + (i%2)*1.0}L Twin-Turbo`, location: ['Hà Nội', 'TP. HCM'][i % 2] },
                competitors: [ 
                    { site: 'Oto.com.vn', price: Math.round(basePrice * 1.04) }, 
                    { site: 'Bonbanh.com', price: Math.round(basePrice * 1.01) } 
                ]
            });
            idCounter++;
        }
    });
}

function renderProductGrid(filter = 'all', searchKeyword = '') {
    const grid = document.getElementById('main-product-grid'); 
    grid.innerHTML = '';
    let filtered = filter === 'all' ? allProducts : allProducts.filter(p => p.cate === filter);
    if (searchKeyword) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchKeyword.toLowerCase()));

    filtered.forEach(p => {
        const card = document.createElement('div'); 
        card.className = 'luxury-card';
        card.innerHTML = `
            <div class="card-img-box">
                <img src="${p.img}" alt="${p.name}">
                <span class="badge-luxury">${p.status === 'moi' ? 'NEW' : 'CERTIFIED'}</span>
            </div>
            <div class="card-body">
                <h4 class="product-title">${p.name}</h4>
                <div class="specs-line">${p.specs.engine} <span>•</span> ${p.specs.location}</div>
                <div class="price-row"><span class="price-current">${p.price.toLocaleString()} Tr</span></div>
                
                <div style="margin-bottom: 15px;">
                    <a href="#" onclick="showDetail(${p.id}); return false;" style="color: #a88a55; font-size: 11px; text-decoration: underline; letter-spacing: 0.5px;">Xem thông tin chi tiết xe này</a>
                </div>

                <div class="btn-group">
                    <button class="btn-action btn-ai" onclick="askAiAboutProduct(${p.id})">🤖 Hỏi AI</button>
                    <button class="btn-action btn-compare" onclick="openCompare(${p.id})">📊 Đối chiếu</button>
                </div>
                <button class="btn-luxury-buy" onclick="addToCart(${p.id})" style="margin-top:8px;">🛒 THÊM VÀO GIỎ HÀNG</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openCompare(id) {
    const p = allProducts.find(item => item.id === id);
    document.getElementById('comp-product-name').innerText = `📊 Chỉ số thị trường: ${p.name}`;
    const tbody = document.getElementById('compare-rows'); 
    tbody.innerHTML = '';
    
    p.competitors.forEach(comp => {
        const diff = comp.price - p.price;
        tbody.innerHTML += `<tr><td><strong>${comp.site}</strong></td><td>${comp.price} Tr</td><td style="color:#ff4444; font-weight:bold;">+${diff} Tr (Đắt hơn)</td></tr>`;
    });
    toggleCompareModal();
}

function toggleCompareModal() { 
    const m = document.getElementById('compare-modal'); 
    m.style.display = m.style.display === 'block' ? 'none' : 'block'; 
}

function showDetail(id) {
    const p = allProducts.find(item => item.id === id);
    const detailContent = document.getElementById('detail-content');
    const statusText = p.status === 'moi' ? '<span style="color: #4CAF50; font-weight: bold;">Mới 100% (Brand New)</span>' : '<span style="color: #FF9800; font-weight: bold;">Đã qua sử dụng (Lướt)</span>';
    
    detailContent.innerHTML = `
        <img src="${p.img}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 4px;">
        <h2 style="color: #a88a55; margin: 20px 0 15px; font-family: 'Cinzel', serif;">${p.name}</h2>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; background: rgba(255,255,255,0.02); padding: 15px; border-radius: 4px; border: 1px solid #333;">
            <p style="color: #fff; font-size: 15px; grid-column: 1 / -1;"><strong>Giá niêm yết:</strong> <span style="color: #a88a55; font-weight: bold; font-size: 18px;">${p.price.toLocaleString()} Triệu VNĐ</span></p>
            <p style="color: #ccc; font-size: 13px;"><strong>Tình trạng:</strong> ${statusText}</p>
            <p style="color: #ccc; font-size: 13px;"><strong>Đã chạy (Odo):</strong> ${p.mileage}</p>
            <p style="color: #ccc; font-size: 13px;"><strong>Màu sắc:</strong> ${p.color}</p>
            <p style="color: #ccc; font-size: 13px;"><strong>Động cơ:</strong> ${p.specs.engine}</p>
            <p style="color: #ccc; font-size: 13px;"><strong>Vị trí kho xe:</strong> ${p.specs.location}</p>
        </div>

        <p style="color: #aaa; line-height: 1.6; font-size: 13px; text-align: justify; padding-top: 10px; border-top: 1px dashed #333;">Đây là chiếc xe thuộc bộ sưu tập phân khúc ${p.cate.toUpperCase()}. Phiên bản Executive Edition được trang bị đầy đủ các tinh hoa an toàn công nghệ cao và mang đến trải nghiệm lái đỉnh cao. Quanh Thuần Bán Siêu Xe cam kết bảo chứng chất lượng và vận chuyển tận phủ bằng xe thớt chuyên dụng.</p>
        
        <button class="btn-luxury-buy" onclick="addToCart(${p.id}); closeDetailModal();" style="margin-top:25px; padding: 15px; width: 100%; font-size: 14px;">🛒 TIẾN HÀNH ĐẶT LỆNH GIỮ CHỖ</button>
    `;
    
    document.getElementById('detail-modal').style.display = 'block';
}

function closeDetailModal() {
    document.getElementById('detail-modal').style.display = 'none';
}

/* =========================================================================
   PHÂN HỆ ĐIỀU PHỐI API CHATBOX LUXURY - ROUTER TỪ KHÓA THÔNG MINH
   ========================================================================= */
function toggleCustomChat() {
    const win = document.getElementById('custom-chat-window');
    win.style.display = (win.style.display === 'none' || win.style.display === '') ? 'flex' : 'none';
}

let lastSelectedCarForAi = null;

function askAiAboutProduct(id) {
    const p = allProducts.find(item => item.id === id);
    if (!p) return;
    
    lastSelectedCarForAi = p; 
    document.getElementById('custom-chat-window').style.display = 'flex';
    
    const aiPromptText = `Hệ thống gửi lệnh thẩm định: Mã định danh ID_Tài_Sản [${p.id}]. Tên xe "${p.name}". Mức đầu tư: ${p.price} Triệu. Hệ truyền động: ${p.specs.engine}. Trạng thái: ${p.status === 'moi' ? 'Mới 100%' : 'Xe lướt qua sử dụng'} với số Km vận hành (Odo) là ${p.mileage}. Màu ngoại thất: ${p.color}.`;
    
    appendChatMessage(`Tôi muốn thẩm định thông tin chiếc ${p.name}`, 'user');
    callDifyApi(aiPromptText);
}

function sendCustomChatMessage() {
    const input = document.getElementById('custom-chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    appendChatMessage(text, 'user');
    input.value = '';
    callDifyApi(text);
}

function callDifyApi(queryText) {
    const msgId = 'bot-loading-' + Date.now();
    appendChatMessage('Trợ lý đang truy xuất sơ đồ kỹ thuật kho xe, xin Ngài đợi giây lát...', 'bot', msgId);
    
    fetch(DIFY_API_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${DIFY_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            inputs: {},
            query: queryText,
            response_mode: 'blocking',
            user: 'customer_vip_quanh'
        })
    })
    .then(res => {
        if (!res.ok) throw new Error('Dữ liệu chuyển tiếp sang mô phỏng dự phòng');
        return res.json();
    })
    .then(data => {
        const loadingDiv = document.getElementById(msgId);
        if (loadingDiv) loadingDiv.remove();
        
        if (data && data.answer) {
            const formattedAnswer = parseMarkdownToHtml(data.answer);
            appendChatMessage(formattedAnswer, 'bot');
        } else {
            executeFailSafeSimulation(msgId, queryText);
        }
    })
    .catch(err => {
        // CHUYỂN TIẾP LUỒNG CÙNG DỮ LIỆU CÂU HỎI TEXT
        executeFailSafeSimulation(msgId, queryText);
    });
}

// BỘ NÃO GIẢ LẬP ĐA NHIỆM CHÍNH XÁC: ĐỌC HIỂU TẤT CẢ CÂU HỎI TỰ DO
function executeFailSafeSimulation(loadingId, queryText) {
    const loadingDiv = document.getElementById(loadingId);
    if (loadingDiv) loadingDiv.remove();
    
    const txt = queryText ? queryText.toLowerCase().trim() : "";
    let response = "";

    // LUỒNG 1: XỬ LÝ LỆNH AUTOMATION TỪ NÚT "HỎI AI" SẢN PHẨM
    if (txt.includes("hệ thống gửi lệnh thẩm định")) {
        const p = lastSelectedCarForAi;
        response = `Kính chào Ngài. Quyết định thẩm định chiếc **${p.name}** quả thực là minh chứng cho một tầm nhìn đẳng cấp và gu lựa chọn kiệt tác đỉnh cao của Ngài!<br><br>Sở hữu khối động cơ mãnh thú **${p.specs.engine}**, chiếc xe mang sắc áo quý tộc **${p.color}** này đang ở trạng thái **${p.status === 'moi' ? 'Mới đập hộp 100%' : 'Siêu lướt hoàn hảo với chỉ ' + p.mileage}** và được bảo mật tại kho xe **${p.specs.location}**.<br><br>Với mức đầu tư quyền lực **${p.price.toLocaleString()} Triệu VNĐ**, gói bảo hiểm tài sản xa xỉ 0.5% đã được hệ thống kích hoạt sẵn sàng. Hồ sơ mật đã lập, kính mời Ngài nhấn nút đặc quyền phía dưới để lập tiếp nhận tài sản vào tủ xe của mình:<br><br>[🛒 THÊM VÀO GIỎ HÀNG](cart:${p.id})`;
        appendChatMessage(parseMarkdownToHtml(response), 'bot');
        return;
    }
    
    // LUỒNG 2: QUÉT TỪ KHÓA TỰ ĐỘNG KHI NGÀI GÕ CHAT TAY TỰ DO
    if (txt.includes("bảo hành") || txt.includes("bảo dưỡng") || txt.includes("sửa")) {
        response = "Kính thưa Ngài, hệ thống Quanh Thuần bảo chứng đặc quyền **Bảo hành toàn diện chính hãng lên đến 5 năm** cho mọi dòng siêu xe xuất kho. Đội ngũ chuyên gia kỹ nghệ cơ khí hàng đầu của chúng tôi sẽ di chuyển trực tiếp bằng xe thớt đến tận phủ đệ để bảo dưỡng định kỳ VVIP hoàn toàn miễn phí cho Ngài.";
    } 
    else if (txt.includes("giao") || txt.includes("vận chuyển") || txt.includes("ship") || txt.includes("đến") || txt.includes("nhận xe")) {
        response = "Kính thưa Ngài, hệ thống Quanh Thuần áp dụng đặc quyền **Vận chuyển VIP bằng xe thớt chuyên dụng khép kín** bảo mật trên toàn quốc. Siêu xe của Ngài sẽ được bàn giao tận khuôn viên phủ đệ/dinh thự hoàn toàn miễn phí, đi kèm lễ bàn giao trang trọng xứng tầm vị thế của Ngài.";
    } 
    else if (txt.includes("thanh toán") || txt.includes("tiền") || txt.includes("chuyển khoản") || txt.includes("bank") || txt.includes("cọc") || txt.includes("trả góp")) {
        response = "Về phương thức bảo chứng tài chính, Ngài có thể linh hoạt lựa chọn giữa hai hình thức bảo mật: **Chuyển khoản định danh vào tài khoản Hoàng Gia** của hệ thống hoặc **Ký quỹ hiện kim trực tiếp** ngay khi siêu xe cập phủ và Ngài hoàn tất thẩm định.";
    } 
    else if (txt.includes("bảo hiểm") || txt.includes("thuế") || txt.includes("bảo hộ")) {
        response = "Thưa Ngài, mọi siêu xe xuất kho từ hệ thống Quanh Thuần đều được hưởng đặc quyền **Gói bảo hiểm tài sản xa xỉ trị giá 0.5%**. Gói này bảo hộ toàn diện cho kiệt tác của Ngài từ lúc rời kho an ninh cho đến khi bánh xe chính thức lăn vào garage dinh thự.";
    } 
    else if (txt.includes("giá") || txt.includes("bao nhiêu") || txt.includes("tốn bao nhiêu")) {
        if (lastSelectedCarForAi) {
            response = `Chiếc **${lastSelectedCarForAi.name}** mà Ngài vừa để mắt tới đang có mức niêm yết đặc quyền là **${lastSelectedCarForAi.price.toLocaleString()} Triệu VNĐ**. Ngài có muốn tôi kích hoạt lệnh đưa siêu xe này vào giỏ hàng ngay bây giờ không?`;
        } else {
            response = "Kính thưa Ngài, các kiệt tác tại sàn giao dịch Quanh Thuần có mức đầu tư trải dài tùy phân khúc đặc quyền. Ngài có thể nhấn nút **[🤖 Hỏi AI]** ở bất kỳ chiếc xe nào ngài ưng ý để tôi lập tức tra cứu giá trị định danh và kích hoạt hồ sơ mật.";
        }
    } 
    else if (txt.includes("hello") || txt.includes("chào") || txt.includes("hi ") || txt.includes("bạn là ai")) {
        response = "Kính chào Quý Ngài độc bản. Tôi là Quản gia Tối cao điều phối cỗ máy tự động Quanh Thuần. Tôi ở đây để cung cấp sơ đồ kỹ thuật, bảo chứng tài chính và điều phối lộ trình xe thớt VIP đưa siêu xe về dinh thự của Ngài. Hôm nay, Ngài muốn thẩm định kiệt tác nào?";
    }
    else {
        response = "Tôi đã ghi nhận tâm tư chuyên sâu của Ngài và đang cho đồng bộ hệ thống dữ liệu. Để nhận được đặc quyền phục vụ tốt nhất, Ngài có thể nhấn nút **[🤖 Hỏi AI]** trên bất kỳ sản phẩm nào để tôi lập tức mở khóa hồ sơ kỹ thuật chi tiết.";
    }

    appendChatMessage(parseMarkdownToHtml(response), 'bot');
}

function appendChatMessage(text, sender, id = '') {
    const container = document.getElementById('custom-chat-messages');
    const div = document.createElement('div');
    div.className = sender === 'user' ? 'msg-user' : 'msg-bot';
    if (id) div.id = id;
    
    if (sender === 'bot') {
        div.innerHTML = text; 
    } else {
        div.textContent = text;
    }
    
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function parseMarkdownToHtml(text) {
    let html = text.replace(/\[([^\]]+)\]\(cart:(\d+)\)/g, '<a href="#" onclick="addToCart($2); return false;">$1</a>');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    return html;
}

/* GIỎ HÀNG VÀ THANH TOÁN */
function toggleCartModal() { 
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    drawer.classList.toggle('active');
    overlay.classList.toggle('active');
    
    if (drawer.classList.contains('active')) {
        goToCart();
        renderCartList();
    }
}

function goToCheckout() {
    if (cart.length === 0) return;
    document.getElementById('cart-view').style.display = 'none';
    document.getElementById('checkout-view').style.display = 'block';
    document.getElementById('drawer-title').innerText = 'XÁC NHẬN ĐỊNH DANH';
}

function goToCart() {
    document.getElementById('checkout-view').style.display = 'none';
    document.getElementById('cart-view').style.display = 'block';
    document.getElementById('drawer-title').innerText = '🛒 ĐẶC QUYỀN SỞ HỮU';
}

function addToCart(id) {
    const p = allProducts.find(item => item.id === id); 
    if (!p) return;
    cart.push(p);
    document.getElementById('cart-count').innerText = cart.length;
    toggleCartModal(); 
}

function removeFromCart(index) {
    cart.splice(index, 1);
    document.getElementById('cart-count').innerText = cart.length;
    renderCartList();
}

function renderCartList() {
    const list = document.getElementById('cart-items-list'); 
    list.innerHTML = ''; 
    let subtotal = 0;
    
    if (cart.length === 0) {
        list.innerHTML = '<div class="empty-cart-msg">Ngài chưa lựa chọn siêu xe nào vào bộ sưu tập.</div>';
        document.getElementById('cart-subtotal').innerText = '0 Tr';
        document.getElementById('cart-insurance').innerText = '0 Tr';
        document.getElementById('cart-total-price').innerText = '0 Tr';
        document.getElementById('btn-to-checkout').style.opacity = '0.5';
        document.getElementById('btn-to-checkout').style.pointerEvents = 'none';
        return;
    }

    document.getElementById('btn-to-checkout').style.opacity = '1';
    document.getElementById('btn-to-checkout').style.pointerEvents = 'auto';

    cart.forEach((item, index) => {
        subtotal += item.price;
        list.innerHTML += `
            <div class="cart-item-detail">
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.specs.engine}</p>
                    <strong style="color:#a88a55; font-size:15px;">${item.price.toLocaleString()} Tr</strong>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})" title="Xóa">✕</button>
            </div>
        `;
    });
    
    const insurance = Math.round(subtotal * 0.005);
    const total = subtotal + insurance;

    document.getElementById('cart-subtotal').innerText = subtotal.toLocaleString() + ' Tr';
    document.getElementById('cart-insurance').innerText = insurance.toLocaleString() + ' Tr';
    document.getElementById('cart-total-price').innerText = total.toLocaleString() + ' Tr';
}

function processCheckout(event) {
    event.preventDefault();
    if (cart.length === 0) return;
    
    toggleCartModal();
    document.getElementById('success-popup').style.display = 'flex';
    
    cart = []; 
    document.getElementById('cart-count').innerText = '0';
    document.getElementById('checkout-form').reset();
}

function closeSuccessPopup() {
    document.getElementById('success-popup').style.display = 'none';
}

window.addEventListener('DOMContentLoaded', () => {
    generate100Products(); 
    renderProductGrid('all');
    
    document.querySelectorAll('.cate-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelector('.cate-item.active').classList.remove('active');
            item.classList.add('active'); 
            renderProductGrid(item.getAttribute('data-filter'));
        });
    });
    
    document.getElementById('search-btn').addEventListener('click', () => {
        renderProductGrid('all', document.getElementById('search-input').value);
    });
});