class SalesManagementSystem {
    constructor() {
        this.data = {
            sales: [],
            contracts: [],
            customers: [],
            products: [],
            settings: {
                botToken: '',
                chatId: ''
            }
        };

        this.init();
        this.loadData();
        this.setupEventListeners();
        this.updateDashboard();
    }

    init() {
        // Initialize navigation
        this.setupNavigation();

        // Initialize forms
        this.setupForms();

        // Initialize charts
        this.initCharts();

        // Load initial data
        this.populateSelects();

        console.log('نظام إدارة المبيعات - Tag ElMalek تم تحميله بنجاح');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('.section');
        const pageTitle = document.getElementById('page-title');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();

                // Remove active class from all nav items and sections
                navItems.forEach(nav => nav.classList.remove('active'));
                sections.forEach(section => section.classList.remove('active'));

                // Add active class to clicked nav item
                item.classList.add('active');

                // Show corresponding section
                const sectionId = item.getAttribute('data-section');
                const section = document.getElementById(sectionId);
                if (section) {
                    section.classList.add('active');

                    // Update page title
                    const titles = {
                        'dashboard': 'لوحة التحكم',
                        'sales': 'إدارة المبيعات',
                        'contracts': 'إدارة الاتفاقات',
                        'customers': 'إدارة العملاء',
                        'products': 'إدارة المنتجات',
                        'reports': 'التقارير والإحصائيات',
                        'settings': 'إعدادات النظام'
                    };
                    pageTitle.textContent = titles[sectionId];

                    // Update data for the active section
                    this.updateSectionData(sectionId);
                }
            });
        });

        // Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const sidebar = document.querySelector('.sidebar');

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }
    }

    setupForms() {
        // Sale form
        const saleForm = document.getElementById('sale-form');
        if (saleForm) {
            saleForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addSale();
            });
        }

        // Contract form
        const contractForm = document.getElementById('contract-form');
        if (contractForm) {
            contractForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addContract();
            });
        }

        // Customer form
        const customerForm = document.getElementById('customer-form');
        if (customerForm) {
            customerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addCustomer();
            });
        }

        // Product form
        const productForm = document.getElementById('product-form');
        if (productForm) {
            productForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addProduct();
            });
        }
    }

    setupEventListeners() {
        // Auto-update price when product is selected
        const saleProduct = document.getElementById('sale-product');
        const salePrice = document.getElementById('sale-price');

        if (saleProduct && salePrice) {
            saleProduct.addEventListener('change', (e) => {
                const productId = e.target.value;
                const product = this.data.products.find(p => p.id === productId);
                if (product) {
                    salePrice.value = product.price;
                }
            });
        }

        // Auto-calculate contract end date
        const contractStart = document.getElementById('contract-start');
        const contractDuration = document.getElementById('contract-duration');
        const contractEnd = document.getElementById('contract-end');

        if (contractStart && contractDuration && contractEnd) {
            const updateEndDate = () => {
                if (contractStart.value && contractDuration.value) {
                    const startDate = new Date(contractStart.value);
                    const duration = parseInt(contractDuration.value);
                    const endDate = new Date(startDate);
                    endDate.setMonth(endDate.getMonth() + duration);
                    contractEnd.value = endDate.toISOString().split('T')[0];
                }
            };

            contractStart.addEventListener('change', updateEndDate);
            contractDuration.addEventListener('input', updateEndDate);
        }
    }

    // Data Management Methods
    loadData() {
        try {
            const savedData = localStorage.getItem('tagelmalek_sales_data');
            if (savedData) {
                this.data = { ...this.data, ...JSON.parse(savedData) };
                console.log('تم تحميل البيانات من التخزين المحلي');
            } else {
                // Load sample data if no saved data exists
                this.loadSampleData();
            }
        } catch (error) {
            console.error('خطأ في تحميل البيانات:', error);
            this.loadSampleData();
        }
    }

    saveData() {
        try {
            localStorage.setItem('tagelmalek_sales_data', JSON.stringify(this.data));

            // Save to JSON files (for backup)
            this.saveToJsonFile('sales.json', this.data.sales);
            this.saveToJsonFile('contracts.json', this.data.contracts);
            this.saveToJsonFile('customers.json', this.data.customers);
            this.saveToJsonFile('products.json', this.data.products);

            console.log('تم حفظ البيانات بنجاح');
            return true;
        } catch (error) {
            console.error('خطأ في حفظ البيانات:', error);
            return false;
        }
    }

    saveToJsonFile(filename, data) {
        try {
            const jsonData = JSON.stringify(data, null, 2);
            const blob = new Blob([jsonData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);

            // This would save to downloads folder in a real implementation
            // For now, we'll just log it
            console.log(`بيانات ${filename} جاهزة للحفظ:`, data);
        } catch (error) {
            console.error(`خطأ في حفظ ${filename}:`, error);
        }
    }

    loadSampleData() {
        // Sample customers
        this.data.customers = [
            {
                id: 'cust001',
                name: 'أحمد محمد علي',
                phone: '01012345678',
                email: 'ahmed@example.com',
                company: 'شركة النور للتجارة',
                address: 'القاهرة، مصر الجديدة',
                totalPurchases: 15000,
                registrationDate: '2024-01-15'
            },
            {
                id: 'cust002',
                name: 'فاطمة حسن',
                phone: '01098765432',
                email: 'fatma@example.com',
                company: 'مؤسسة الأمل',
                address: 'الجيزة، المهندسين',
                totalPurchases: 8500,
                registrationDate: '2024-02-20'
            },
            {
                id: 'cust003',
                name: 'محمود عبد الرحمن',
                phone: '01155667788',
                email: 'mahmoud@example.com',
                company: 'شركة البركة',
                address: 'الاسكندرية، سيدي جابر',
                totalPurchases: 22000,
                registrationDate: '2023-12-10'
            }
        ];

        // Sample products
        this.data.products = [
            {
                id: 'prod001',
                name: 'جهاز كمبيوتر محمول Dell',
                code: 'DELL-001',
                price: 15000,
                stock: 25,
                category: 'إلكترونيات',
                minStock: 5,
                description: 'جهاز كمبيوتر محمول عالي الأداء',
                status: 'متاح'
            },
            {
                id: 'prod002',
                name: 'طابعة HP LaserJet',
                code: 'HP-002',
                price: 3500,
                stock: 15,
                category: 'إلكترونيات',
                minStock: 3,
                description: 'طابعة ليزر سريعة وموثوقة',
                status: 'متاح'
            },
            {
                id: 'prod003',
                name: 'شاشة Samsung 27 بوصة',
                code: 'SAM-003',
                price: 4200,
                stock: 30,
                category: 'إلكترونيات',
                minStock: 8,
                description: 'شاشة عالية الدقة للألعاب والعمل',
                status: 'متاح'
            }
        ];

        // Sample sales
        this.data.sales = [
            {
                id: 'sale001',
                invoiceNumber: 'INV-001',
                customerId: 'cust001',
                customerName: 'أحمد محمد علي',
                productId: 'prod001',
                productName: 'جهاز كمبيوتر محمول Dell',
                quantity: 2,
                price: 15000,
                total: 30000,
                date: '2024-08-20',
                status: 'مكتملة',
                notes: 'تم التسليم بنجاح'
            },
            {
                id: 'sale002',
                invoiceNumber: 'INV-002',
                customerId: 'cust002',
                customerName: 'فاطمة حسن',
                productId: 'prod002',
                productName: 'طابعة HP LaserJet',
                quantity: 1,
                price: 3500,
                total: 3500,
                date: '2024-08-21',
                status: 'قيد التنفيذ',
                notes: 'في انتظار التسليم'
            },
            {
                id: 'sale003',
                invoiceNumber: 'INV-003',
                customerId: 'cust003',
                customerName: 'محمود عبد الرحمن',
                productId: 'prod003',
                productName: 'شاشة Samsung 27 بوصة',
                quantity: 3,
                price: 4200,
                total: 12600,
                date: '2024-08-22',
                status: 'مكتملة',
                notes: 'عميل مميز'
            }
        ];

        // Sample contracts
        this.data.contracts = [
            {
                id: 'cont001',
                contractNumber: 'CONT-001',
                customerId: 'cust001',
                customerName: 'أحمد محمد علي',
                type: 'خدمات',
                value: 50000,
                duration: 12,
                startDate: '2024-08-01',
                endDate: '2025-08-01',
                status: 'نشط',
                details: 'اتفاق صيانة شاملة للأجهزة'
            },
            {
                id: 'cont002',
                contractNumber: 'CONT-002',
                customerId: 'cust003',
                customerName: 'محمود عبد الرحمن',
                type: 'توريد',
                value: 75000,
                duration: 6,
                startDate: '2024-07-15',
                endDate: '2025-01-15',
                status: 'نشط',
                details: 'توريد معدات مكتبية شهريا'
            }
        ];

        this.saveData();
        console.log('تم تحميل البيانات التجريبية');
    }

    generateId(prefix = 'item') {
        return `${prefix}${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
    }

    // CRUD Operations
    addSale() {
        const customerId = document.getElementById('sale-customer').value;
        const productId = document.getElementById('sale-product').value;
        const quantity = parseInt(document.getElementById('sale-quantity').value);
        const price = parseFloat(document.getElementById('sale-price').value);
        const notes = document.getElementById('sale-notes').value;

        if (!customerId || !productId || !quantity || !price) {
            this.showAlert('يرجى ملء جميع الحقول المطلوبة', 'danger');
            return;
        }

        const customer = this.data.customers.find(c => c.id === customerId);
        const product = this.data.products.find(p => p.id === productId);

        if (!customer || !product) {
            this.showAlert('العميل أو المنتج غير موجود', 'danger');
            return;
        }

        // Check stock availability
        if (product.stock < quantity) {
            this.showAlert(`الكمية المتاحة غير كافية. المتاح: ${product.stock}`, 'danger');
            return;
        }

        const sale = {
            id: this.generateId('sale'),
            invoiceNumber: `INV-${String(this.data.sales.length + 1).padStart(3, '0')}`,
            customerId: customerId,
            customerName: customer.name,
            productId: productId,
            productName: product.name,
            quantity: quantity,
            price: price,
            total: quantity * price,
            date: new Date().toISOString().split('T')[0],
            status: 'مكتملة',
            notes: notes
        };

        this.data.sales.push(sale);

        // Update product stock
        product.stock -= quantity;

        // Update customer total purchases
        customer.totalPurchases += sale.total;

        this.saveData();
        this.updateSalesTable();
        this.updateDashboard();
        this.closeModal('saleModal');

        // Send to Telegram
        this.sendToTelegram(`🛒 مبيعة جديدة
📋 رقم الفاتورة: ${sale.invoiceNumber}
👤 العميل: ${customer.name}
📦 المنتج: ${product.name}
🔢 الكمية: ${quantity}
💰 المبلغ: ${sale.total.toLocaleString()} ج.م
📅 التاريخ: ${sale.date}`);

        this.showAlert('تم إضافة المبيعة بنجاح', 'success');
        document.getElementById('sale-form').reset();
    }

    addContract() {
        const customerId = document.getElementById('contract-customer').value;
        const type = document.getElementById('contract-type').value;
        const value = parseFloat(document.getElementById('contract-value').value);
        const duration = parseInt(document.getElementById('contract-duration').value);
        const startDate = document.getElementById('contract-start').value;
        const endDate = document.getElementById('contract-end').value;
        const details = document.getElementById('contract-details').value;

        if (!customerId || !type || !value || !duration || !startDate || !endDate || !details) {
            this.showAlert('يرجى ملء جميع الحقول المطلوبة', 'danger');
            return;
        }

        const customer = this.data.customers.find(c => c.id === customerId);
        if (!customer) {
            this.showAlert('العميل غير موجود', 'danger');
            return;
        }

        const contract = {
            id: this.generateId('cont'),
            contractNumber: `CONT-${String(this.data.contracts.length + 1).padStart(3, '0')}`,
            customerId: customerId,
            customerName: customer.name,
            type: type,
            value: value,
            duration: duration,
            startDate: startDate,
            endDate: endDate,
            status: 'نشط',
            details: details
        };

        this.data.contracts.push(contract);
        this.saveData();
        this.updateContractsTable();
        this.updateDashboard();
        this.closeModal('contractModal');

        // Send to Telegram
        this.sendToTelegram(`📝 اتفاق جديد
📋 رقم الاتفاق: ${contract.contractNumber}
👤 العميل: ${customer.name}
📋 النوع: ${type}
💰 القيمة: ${value.toLocaleString()} ج.م
⏰ المدة: ${duration} شهر
📅 من: ${startDate} إلى: ${endDate}`);

        this.showAlert('تم إضافة الاتفاق بنجاح', 'success');
        document.getElementById('contract-form').reset();
    }

    addCustomer() {
        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        const email = document.getElementById('customer-email').value;
        const company = document.getElementById('customer-company').value;
        const address = document.getElementById('customer-address').value;

        if (!name || !phone) {
            this.showAlert('يرجى ملء الحقول المطلوبة (الاسم ورقم الهاتف)', 'danger');
            return;
        }

        const customer = {
            id: this.generateId('cust'),
            name: name,
            phone: phone,
            email: email,
            company: company,
            address: address,
            totalPurchases: 0,
            registrationDate: new Date().toISOString().split('T')[0]
        };

        this.data.customers.push(customer);
        this.saveData();
        this.updateCustomersTable();
        this.populateSelects();
        this.updateDashboard();
        this.closeModal('customerModal');

        // Send to Telegram
        this.sendToTelegram(`👤 عميل جديد
📝 الاسم: ${name}
📱 الهاتف: ${phone}
🏢 الشركة: ${company || 'غير محدد'}
📧 البريد: ${email || 'غير محدد'}
📅 تاريخ التسجيل: ${customer.registrationDate}`);

        this.showAlert('تم إضافة العميل بنجاح', 'success');
        document.getElementById('customer-form').reset();
    }

    addProduct() {
        const name = document.getElementById('product-name').value;
        const code = document.getElementById('product-code').value;
        const price = parseFloat(document.getElementById('product-price').value);
        const stock = parseInt(document.getElementById('product-stock').value);
        const category = document.getElementById('product-category').value;
        const minStock = parseInt(document.getElementById('product-min-stock').value) || 0;
        const description = document.getElementById('product-description').value;

        if (!name || !code || !price || stock === undefined || !category) {
            this.showAlert('يرجى ملء جميع الحقول المطلوبة', 'danger');
            return;
        }

        // Check if product code already exists
        const existingProduct = this.data.products.find(p => p.code === code);
        if (existingProduct) {
            this.showAlert('كود المنتج موجود بالفعل', 'danger');
            return;
        }

        const product = {
            id: this.generateId('prod'),
            name: name,
            code: code,
            price: price,
            stock: stock,
            category: category,
            minStock: minStock,
            description: description,
            status: stock > 0 ? 'متاح' : 'غير متاح'
        };

        this.data.products.push(product);
        this.saveData();
        this.updateProductsTable();
        this.populateSelects();
        this.closeModal('productModal');

        // Send to Telegram
        this.sendToTelegram(`📦 منتج جديد
📝 الاسم: ${name}
🏷️ الكود: ${code}
💰 السعر: ${price.toLocaleString()} ج.م
📊 الكمية: ${stock}
📂 الفئة: ${category}`);

        this.showAlert('تم إضافة المنتج بنجاح', 'success');
        document.getElementById('product-form').reset();
    }

    // Update Table Methods
    updateSalesTable() {
        const tbody = document.getElementById('sales-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.sales.forEach(sale => {
            const row = `
                <tr>
                    <td>${sale.invoiceNumber}</td>
                    <td>${sale.customerName}</td>
                    <td>${sale.productName}</td>
                    <td>${sale.quantity}</td>
                    <td>${sale.total.toLocaleString()} ج.م</td>
                    <td>${sale.date}</td>
                    <td><span class="status-badge status-${sale.status === 'مكتملة' ? 'completed' : 'pending'}">${sale.status}</span></td>
                    <td class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="salesSystem.editSale('${sale.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="salesSystem.deleteSale('${sale.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }

    updateContractsTable() {
        const tbody = document.getElementById('contracts-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.contracts.forEach(contract => {
            const row = `
                <tr>
                    <td>${contract.contractNumber}</td>
                    <td>${contract.customerName}</td>
                    <td>${contract.type}</td>
                    <td>${contract.value.toLocaleString()} ج.م</td>
                    <td>${contract.startDate}</td>
                    <td>${contract.endDate}</td>
                    <td><span class="status-badge status-${contract.status === 'نشط' ? 'active' : 'completed'}">${contract.status}</span></td>
                    <td class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="salesSystem.editContract('${contract.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="salesSystem.deleteContract('${contract.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }

    updateCustomersTable() {
        const tbody = document.getElementById('customers-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.customers.forEach(customer => {
            const row = `
                <tr>
                    <td>${customer.name}</td>
                    <td>${customer.phone}</td>
                    <td>${customer.email || '-'}</td>
                    <td>${customer.address || '-'}</td>
                    <td>${customer.totalPurchases.toLocaleString()} ج.م</td>
                    <td>${customer.registrationDate}</td>
                    <td class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="salesSystem.editCustomer('${customer.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="salesSystem.deleteCustomer('${customer.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }

    updateProductsTable() {
        const tbody = document.getElementById('products-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.data.products.forEach(product => {
            const lowStock = product.stock <= product.minStock;
            const row = `
                <tr ${lowStock ? 'style="background-color: #fff3cd;"' : ''}>
                    <td>${product.name} ${lowStock ? '<i class="fas fa-exclamation-triangle" style="color: #856404;" title="مخزون منخفض"></i>' : ''}</td>
                    <td>${product.code}</td>
                    <td>${product.price.toLocaleString()} ج.م</td>
                    <td>${product.stock}</td>
                    <td>${product.category}</td>
                    <td><span class="status-badge status-${product.status === 'متاح' ? 'active' : 'pending'}">${product.status}</span></td>
                    <td class="action-buttons">
                        <button class="btn btn-sm btn-warning" onclick="salesSystem.editProduct('${product.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="salesSystem.deleteProduct('${product.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.innerHTML += row;
        });
    }

    populateSelects() {
        // Populate customer selects
        const customerSelects = ['sale-customer', 'contract-customer'];
        customerSelects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (select) {
                const currentValue = select.value;
                select.innerHTML = '<option value="">اختر العميل</option>';
                this.data.customers.forEach(customer => {
                    const option = document.createElement('option');
                    option.value = customer.id;
                    option.textContent = customer.name;
                    if (customer.id === currentValue) option.selected = true;
                    select.appendChild(option);
                });
            }
        });

        // Populate product select
        const productSelect = document.getElementById('sale-product');
        if (productSelect) {
            const currentValue = productSelect.value;
            productSelect.innerHTML = '<option value="">اختر المنتج</option>';
            this.data.products.forEach(product => {
                if (product.stock > 0) {
                    const option = document.createElement('option');
                    option.value = product.id;
                    option.textContent = `${product.name} (${product.stock} متاح)`;
                    if (product.id === currentValue) option.selected = true;
                    productSelect.appendChild(option);
                }
            });
        }
    }

    updateSectionData(sectionId) {
        switch (sectionId) {
            case 'sales':
                this.updateSalesTable();
                break;
            case 'contracts':
                this.updateContractsTable();
                break;
            case 'customers':
                this.updateCustomersTable();
                break;
            case 'products':
                this.updateProductsTable();
                break;
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'reports':
                this.updateReports();
                break;
        }
    }

    updateDashboard() {
        // Update statistics
        const totalSales = this.data.sales.reduce((sum, sale) => sum + sale.total, 0);
        const activeContracts = this.data.contracts.filter(c => c.status === 'نشط').length;
        const newCustomers = this.data.customers.filter(c => {
            const regDate = new Date(c.registrationDate);
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
            return regDate >= oneMonthAgo;
        }).length;

        document.getElementById('total-sales').textContent = `${totalSales.toLocaleString()} ج.م`;
        document.getElementById('active-contracts').textContent = activeContracts;
        document.getElementById('new-customers').textContent = newCustomers;

        // Update recent activities
        this.updateRecentActivities();

        // Update charts
        this.updateSalesChart();
    }

    updateRecentActivities() {
        const activitiesList = document.getElementById('recent-activities-list');
        if (!activitiesList) return;

        // Get recent activities (last 5)
        const recentSales = this.data.sales.slice(-3);
        const recentContracts = this.data.contracts.slice(-2);

        let activitiesHtml = '';

        recentSales.forEach(sale => {
            activitiesHtml += `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="fas fa-shopping-cart"></i>
                    </div>
                    <div class="activity-content">
                        <h4>مبيعة جديدة - ${sale.invoiceNumber}</h4>
                        <p>العميل: ${sale.customerName} - ${sale.total.toLocaleString()} ج.م</p>
                    </div>
                </div>
            `;
        });

        recentContracts.forEach(contract => {
            activitiesHtml += `
                <div class="activity-item">
                    <div class="activity-icon">
                        <i class="fas fa-handshake"></i>
                    </div>
                    <div class="activity-content">
                        <h4>اتفاق جديد - ${contract.contractNumber}</h4>
                        <p>العميل: ${contract.customerName} - ${contract.value.toLocaleString()} ج.م</p>
                    </div>
                </div>
            `;
        });

        activitiesList.innerHTML = activitiesHtml;
    }

    initCharts() {
        // Initialize sales chart
        const salesCtx = document.getElementById('salesChart');
        if (salesCtx) {
            this.salesChart = new Chart(salesCtx, {
                type: 'line',
                data: {
                    labels: [],
                    datasets: [{
                        label: 'المبيعات (ج.م)',
                        data: [],
                        borderColor: '#667eea',
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: 'مبيعات آخر 7 أيام'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function (value) {
                                    return value.toLocaleString() + ' ج.م';
                                }
                            }
                        }
                    }
                }
            });
        }
    }

    updateSalesChart() {
        if (!this.salesChart) return;

        // Get last 7 days sales data
        const last7Days = [];
        const salesData = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            last7Days.push(date.toLocaleDateString('ar-EG', {
                month: 'short',
                day: 'numeric'
            }));

            const dayTotal = this.data.sales
                .filter(sale => sale.date === dateStr)
                .reduce((sum, sale) => sum + sale.total, 0);

            salesData.push(dayTotal);
        }

        this.salesChart.data.labels = last7Days;
        this.salesChart.data.datasets[0].data = salesData;
        this.salesChart.update();
    }

    updateReports() {
        // Update monthly chart
        this.updateMonthlyChart();

        // Update products chart
        this.updateProductsChart();
    }

    updateMonthlyChart() {
        const monthlyCtx = document.getElementById('monthlyChart');
        if (!monthlyCtx) return;

        if (this.monthlyChart) {
            this.monthlyChart.destroy();
        }

        // Get monthly sales data for the last 6 months
        const monthlyData = [];
        const monthLabels = [];

        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const monthStr = date.toISOString().substr(0, 7); // YYYY-MM format

            monthLabels.push(date.toLocaleDateString('ar-EG', {
                year: 'numeric',
                month: 'short'
            }));

            const monthTotal = this.data.sales
                .filter(sale => sale.date.substr(0, 7) === monthStr)
                .reduce((sum, sale) => sum + sale.total, 0);

            monthlyData.push(monthTotal);
        }

        this.monthlyChart = new Chart(monthlyCtx, {
            type: 'bar',
            data: {
                labels: monthLabels,
                datasets: [{
                    label: 'المبيعات الشهرية (ج.م)',
                    data: monthlyData,
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: '#667eea',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return value.toLocaleString() + ' ج.م';
                            }
                        }
                    }
                }
            }
        });
    }

    updateProductsChart() {
        const productsCtx = document.getElementById('productsChart');
        if (!productsCtx) return;

        if (this.productsChart) {
            this.productsChart.destroy();
        }

        // Get top 5 selling products
        const productSales = {};
        this.data.sales.forEach(sale => {
            if (productSales[sale.productName]) {
                productSales[sale.productName] += sale.quantity;
            } else {
                productSales[sale.productName] = sale.quantity;
            }
        });

        const sortedProducts = Object.entries(productSales)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        const productNames = sortedProducts.map(p => p[0]);
        const productQuantities = sortedProducts.map(p => p[1]);

        this.productsChart = new Chart(productsCtx, {
            type: 'doughnut',
            data: {
                labels: productNames,
                datasets: [{
                    data: productQuantities,
                    backgroundColor: [
                        '#667eea',
                        '#f093fb',
                        '#4facfe',
                        '#43e97b',
                        '#ffd54f'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Delete Methods
    deleteSale(saleId) {
        if (!confirm('هل أنت متأكد من حذف هذه المبيعة؟')) return;

        const saleIndex = this.data.sales.findIndex(s => s.id === saleId);
        if (saleIndex !== -1) {
            const sale = this.data.sales[saleIndex];

            // Restore product stock
            const product = this.data.products.find(p => p.id === sale.productId);
            if (product) {
                product.stock += sale.quantity;
            }

            // Update customer total purchases
            const customer = this.data.customers.find(c => c.id === sale.customerId);
            if (customer) {
                customer.totalPurchases -= sale.total;
            }

            this.data.sales.splice(saleIndex, 1);
            this.saveData();
            this.updateSalesTable();
            this.updateDashboard();
            this.showAlert('تم حذف المبيعة بنجاح', 'success');
        }
    }

    deleteContract(contractId) {
        if (!confirm('هل أنت متأكد من حذف هذا الاتفاق؟')) return;

        const contractIndex = this.data.contracts.findIndex(c => c.id === contractId);
        if (contractIndex !== -1) {
            this.data.contracts.splice(contractIndex, 1);
            this.saveData();
            this.updateContractsTable();
            this.updateDashboard();
            this.showAlert('تم حذف الاتفاق بنجاح', 'success');
        }
    }

    deleteCustomer(customerId) {
        // Check if customer has sales or contracts
        const hasSales = this.data.sales.some(s => s.customerId === customerId);
        const hasContracts = this.data.contracts.some(c => c.customerId === customerId);

        if (hasSales || hasContracts) {
            this.showAlert('لا يمكن حذف العميل لوجود مبيعات أو اتفاقات مرتبطة به', 'danger');
            return;
        }

        if (!confirm('هل أنت متأكد من حذف هذا العميل؟')) return;

        const customerIndex = this.data.customers.findIndex(c => c.id === customerId);
        if (customerIndex !== -1) {
            this.data.customers.splice(customerIndex, 1);
            this.saveData();
            this.updateCustomersTable();
            this.populateSelects();
            this.updateDashboard();
            this.showAlert('تم حذف العميل بنجاح', 'success');
        }
    }

    deleteProduct(productId) {
        // Check if product has sales
        const hasSales = this.data.sales.some(s => s.productId === productId);

        if (hasSales) {
            this.showAlert('لا يمكن حذف المنتج لوجود مبيعات مرتبطة به', 'danger');
            return;
        }

        if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;

        const productIndex = this.data.products.findIndex(p => p.id === productId);
        if (productIndex !== -1) {
            this.data.products.splice(productIndex, 1);
            this.saveData();
            this.updateProductsTable();
            this.populateSelects();
            this.showAlert('تم حذف المنتج بنجاح', 'success');
        }
    }

    // Telegram Integration
    async sendToTelegram(message) {
        const botToken = this.data.settings.botToken;
        const chatId = this.data.settings.chatId;

        if (!botToken || !chatId) {
            console.log('إعدادات التليجرام غير مكتملة');
            return;
        }

        try {
            const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: `🏷️ Tag ElMalek - نظام إدارة المبيعات

${message}

📅 ${new Date().toLocaleString('ar-EG')}`,
                    parse_mode: 'HTML'
                })
            });

            if (response.ok) {
                console.log('تم إرسال الرسالة إلى التليجرام بنجاح');
            } else {
                console.error('خطأ في إرسال الرسالة إلى التليجرام');
            }
        } catch (error) {
            console.error('خطأ في الاتصال بالتليجرام:', error);
        }
    }

    // Settings Methods
    saveTelegramSettings() {
        const botToken = document.getElementById('bot-token').value.trim();
        const chatId = document.getElementById('chat-id').value.trim();

        if (!botToken || !chatId) {
            this.showAlert('يرجى ملء جميع الحقول', 'danger');
            return;
        }

        this.data.settings.botToken = botToken;
        this.data.settings.chatId = chatId;

        this.saveData();
        this.showAlert('تم حفظ إعدادات التليجرام بنجاح', 'success');
    }

    async testTelegramConnection() {
        const botToken = document.getElementById('bot-token').value.trim();
        const chatId = document.getElementById('chat-id').value.trim();

        if (!botToken || !chatId) {
            this.showAlert('يرجى ملء البيانات أولاً', 'danger');
            return;
        }

        try {
            const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: '✅ تم اختبار الاتصال بنجاح!\n\n🏷️ Tag ElMalek - نظام إدارة المبيعات جاهز للعمل'
                })
            });

            if (response.ok) {
                this.showAlert('تم اختبار الاتصال بنجاح! تحقق من التليجرام', 'success');
            } else {
                this.showAlert('فشل الاتصال. تحقق من البيانات', 'danger');
            }
        } catch (error) {
            this.showAlert('خطأ في الاتصال. تحقق من الإنترنت', 'danger');
        }
    }

    // Export/Import Methods
    exportData() {
        const dataToExport = {
            ...this.data,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };

        const dataStr = JSON.stringify(dataToExport, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `tagelmalek_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        this.showAlert('تم تصدير البيانات بنجاح', 'success');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const importedData = JSON.parse(e.target.result);

                        if (confirm('هل أنت متأكد من استيراد البيانات؟ سيتم استبدال البيانات الحالية.')) {
                            this.data = { ...this.data, ...importedData };
                            this.saveData();
                            this.updateSectionData(document.querySelector('.nav-item.active')?.getAttribute('data-section') || 'dashboard');
                            this.populateSelects();
                            this.showAlert('تم استيراد البيانات بنجاح', 'success');
                        }
                    } catch (error) {
                        this.showAlert('خطأ في قراءة الملف', 'danger');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    // Utility Methods
    showAlert(message, type = 'info') {
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} fade-in`;
        alert.textContent = message;
        alert.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2001;
            min-width: 300px;
            text-align: center;
        `;

        document.body.appendChild(alert);

        // Remove after 3 seconds
        setTimeout(() => {
            alert.classList.add('fade-out');
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.parentNode.removeChild(alert);
                }
            }, 500);
        }, 3000);
    }

    // Edit Methods (placeholders)
    editSale(saleId) {
        // Implementation for editing sales
        console.log('تعديل المبيعة:', saleId);
        this.showAlert('ميزة التعديل قيد التطوير', 'warning');
    }

    editContract(contractId) {
        // Implementation for editing contracts
        console.log('تعديل الاتفاق:', contractId);
        this.showAlert('ميزة التعديل قيد التطوير', 'warning');
    }

    editCustomer(customerId) {
        // Implementation for editing customers
        console.log('تعديل العميل:', customerId);
        this.showAlert('ميزة التعديل قيد التطوير', 'warning');
    }

    editProduct(productId) {
        // Implementation for editing products
        console.log('تعديل المنتج:', productId);
        this.showAlert('ميزة التعديل قيد التطوير', 'warning');
    }
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        // Refresh selects when opening modals
        if (window.salesSystem) {
            window.salesSystem.populateSelects();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Settings Functions
function saveTelegramSettings() {
    if (window.salesSystem) {
        window.salesSystem.saveTelegramSettings();
    }
}

function testTelegramConnection() {
    if (window.salesSystem) {
        window.salesSystem.testTelegramConnection();
    }
}

function exportData() {
    if (window.salesSystem) {
        window.salesSystem.exportData();
    }
}

function importData() {
    if (window.salesSystem) {
        window.salesSystem.importData();
    }
}

// Close modals when clicking outside
window.onclick = function (event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Initialize the system when page loads
document.addEventListener('DOMContentLoaded', function () {
    window.salesSystem = new SalesManagementSystem();
    console.log('🏷️ Tag ElMalek - نظام إدارة المبيعات والاتفاقات جاهز للعمل!');
});

// Auto-save data every 5 minutes
setInterval(() => {
    if (window.salesSystem) {
        window.salesSystem.saveData();
    }
}, 5 * 60 * 1000);
