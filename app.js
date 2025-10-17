const { useState, useEffect } = React;
const { Layout, Card, Row, Col, Button, Typography, Space, Tag, Statistic, Table, Modal, Form, Input, Select, DatePicker, message, Drawer, Tabs, Alert, Progress, Divider, List, Avatar, Badge, Tooltip, Popover, Timeline, Steps } = antd;
const { Title, Paragraph, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;
const { Step } = Steps;

// 模擬數據
const mockDashboardData = {
  totalProducts: 1250,
  totalSuppliers: 45,
  totalCustomers: 320,
  monthlySales: 2850000,
  monthlyPurchases: 2100000,
  totalInventory: 15680,
  lowStockCount: 12,
  recentSales: [
    { id: 1, orderNo: 'SO20250001', customer: { name: 'ABC公司' }, status: 'DELIVERED', totalAmount: 45000, createdAt: '2025-01-15T10:30:00Z' },
    { id: 2, orderNo: 'SO20250002', customer: { name: 'XYZ企業' }, status: 'SHIPPED', totalAmount: 32000, createdAt: '2025-01-15T09:15:00Z' },
    { id: 3, orderNo: 'SO20250003', customer: { name: 'DEF貿易' }, status: 'CONFIRMED', totalAmount: 28000, createdAt: '2025-01-15T08:45:00Z' }
  ],
  lowStockProducts: [
    { id: 1, product: { code: 'P001', name: '商品A' }, quantity: 3, warehouse: { name: '主倉庫' } },
    { id: 2, product: { code: 'P002', name: '商品B' }, quantity: 7, warehouse: { name: '分倉庫' } },
    { id: 3, product: { code: 'P003', name: '商品C' }, quantity: 2, warehouse: { name: '主倉庫' } }
  ]
};

const mockInventoryData = [
  { id: 1, product: { code: 'P001', name: '商品A', category: { name: '電子產品' }, costPrice: 1000 }, warehouse: { name: '主倉庫' }, quantity: 150, updatedAt: '2025-01-15T10:00:00Z' },
  { id: 2, product: { code: 'P002', name: '商品B', category: { name: '辦公用品' }, costPrice: 500 }, warehouse: { name: '分倉庫' }, quantity: 80, updatedAt: '2025-01-15T09:30:00Z' },
  { id: 3, product: { code: 'P003', name: '商品C', category: { name: '電子產品' }, costPrice: 2000 }, warehouse: { name: '主倉庫' }, quantity: 25, updatedAt: '2025-01-15T08:45:00Z' }
];

const mockSalesData = [
  { id: 1, orderNo: 'SO20250001', customer: { name: 'ABC公司' }, orderDate: '2025-01-15', status: 'DELIVERED', totalAmount: 45000, createdAt: '2025-01-15T10:30:00Z' },
  { id: 2, orderNo: 'SO20250002', customer: { name: 'XYZ企業' }, orderDate: '2025-01-15', status: 'SHIPPED', totalAmount: 32000, createdAt: '2025-01-15T09:15:00Z' },
  { id: 3, orderNo: 'SO20250003', customer: { name: 'DEF貿易' }, orderDate: '2025-01-14', status: 'CONFIRMED', totalAmount: 28000, createdAt: '2025-01-14T16:20:00Z' }
];

const mockPurchaseData = [
  { id: 1, orderNo: 'PO20250001', supplier: { name: '供應商A' }, orderDate: '2025-01-15', status: 'RECEIVED', totalAmount: 120000, createdAt: '2025-01-15T14:30:00Z' },
  { id: 2, orderNo: 'PO20250002', supplier: { name: '供應商B' }, orderDate: '2025-01-14', status: 'CONFIRMED', totalAmount: 85000, createdAt: '2025-01-14T11:15:00Z' },
  { id: 3, orderNo: 'PO20250003', supplier: { name: '供應商C' }, orderDate: '2025-01-13', status: 'PENDING', totalAmount: 65000, createdAt: '2025-01-13T09:45:00Z' }
];

// 狀態標籤顏色映射
const getStatusColor = (status) => {
  const statusMap = {
    'PENDING': 'orange',
    'CONFIRMED': 'blue',
    'SHIPPED': 'purple',
    'DELIVERED': 'green',
    'RECEIVED': 'green',
    'CANCELLED': 'red'
  };
  return statusMap[status] || 'default';
};

const getStatusText = (status) => {
  const statusMap = {
    'PENDING': '待處理',
    'CONFIRMED': '已確認',
    'SHIPPED': '已出貨',
    'DELIVERED': '已送達',
    'RECEIVED': '已收貨',
    'CANCELLED': '已取消'
  };
  return statusMap[status] || status;
};

// 儀表板組件
const DashboardDemo = () => {
  const statsCards = [
    {
      title: '總商品數',
      value: mockDashboardData.totalProducts,
      icon: '🛍️',
      color: '#1890ff',
    },
    {
      title: '總供應商',
      value: mockDashboardData.totalSuppliers,
      icon: '🏢',
      color: '#52c41a',
    },
    {
      title: '總客戶數',
      value: mockDashboardData.totalCustomers,
      icon: '👥',
      color: '#faad14',
    },
    {
      title: '本月銷售額',
      value: mockDashboardData.monthlySales,
      prefix: 'NT$ ',
      icon: '💰',
      color: '#f5222d',
    },
  ];

  const recentSalesColumns = [
    { title: '銷貨單號', dataIndex: 'orderNo', key: 'orderNo' },
    { title: '客戶', dataIndex: ['customer', 'name'], key: 'customer' },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
    },
    { 
      title: '金額', 
      dataIndex: 'totalAmount', 
      key: 'totalAmount',
      render: (amount) => `NT$ ${amount.toLocaleString()}`
    },
    { 
      title: '日期', 
      dataIndex: 'createdAt', 
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString()
    }
  ];

  const lowStockColumns = [
    { title: '商品代碼', dataIndex: ['product', 'code'], key: 'code' },
    { title: '商品名稱', dataIndex: ['product', 'name'], key: 'name' },
    { 
      title: '庫存數量', 
      dataIndex: 'quantity', 
      key: 'quantity',
      render: (quantity) => (
        <span style={{ 
          color: quantity < 5 ? '#ff4d4f' : quantity < 10 ? '#faad14' : '#52c41a',
          fontWeight: 'bold'
        }}>
          {quantity}
        </span>
      )
    },
    { title: '倉庫', dataIndex: ['warehouse', 'name'], key: 'warehouse' }
  ];

  return (
    <div>
      <Title level={2}>📊 儀表板</Title>
      <Paragraph>系統概覽和關鍵指標展示</Paragraph>
      
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        {statsCards.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              hoverable
              style={{
                textAlign: 'center',
                background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}05 100%)`,
                border: `1px solid ${stat.color}20`,
              }}
            >
              <div style={{ marginBottom: 16, fontSize: 32 }}>
                {stat.icon}
              </div>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.prefix}
                valueStyle={{ color: stat.color, fontSize: 28, fontWeight: 600 }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card 
            title="📈 最近銷貨單"
            style={{ height: 400 }}
          >
            <Table
              columns={recentSalesColumns}
              dataSource={mockDashboardData.recentSales}
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ y: 280 }}
            />
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card 
            title={`⚠️ 低庫存預警 (${mockDashboardData.lowStockCount} 項)`}
            style={{ height: 400 }}
          >
            <Table
              columns={lowStockColumns}
              dataSource={mockDashboardData.lowStockProducts}
              rowKey="id"
              pagination={false}
              size="small"
              scroll={{ y: 280 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

// 庫存管理組件
const InventoryDemo = () => {
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [logDrawerVisible, setLogDrawerVisible] = useState(false);

  const columns = [
    { title: '商品代碼', dataIndex: ['product', 'code'], key: 'productCode', width: 120 },
    { title: '商品名稱', dataIndex: ['product', 'name'], key: 'productName', width: 200 },
    { title: '分類', dataIndex: ['product', 'category', 'name'], key: 'category', width: 100 },
    { title: '倉庫', dataIndex: ['warehouse', 'name'], key: 'warehouse', width: 120 },
    { 
      title: '庫存數量', 
      dataIndex: 'quantity', 
      key: 'quantity', 
      width: 100,
      render: (quantity) => (
        <span style={{ 
          color: quantity < 10 ? '#ff4d4f' : quantity < 50 ? '#faad14' : '#52c41a',
          fontWeight: 'bold'
        }}>
          {quantity}
        </span>
      )
    },
    { 
      title: '成本單價', 
      dataIndex: ['product', 'costPrice'], 
      key: 'costPrice', 
      width: 100,
      render: (price) => price ? `NT$ ${price.toLocaleString()}` : '-'
    },
    { 
      title: '庫存價值', 
      key: 'stockValue', 
      width: 120,
      render: (record) => {
        const value = record.quantity * (record.product.costPrice || 0);
        return `NT$ ${value.toLocaleString()}`;
      }
    },
    { 
      title: '最後更新', 
      dataIndex: 'updatedAt', 
      key: 'updatedAt', 
      width: 120,
      render: (date) => new Date(date).toLocaleDateString()
    },
    {
      title: '操作',
      key: 'actions',
      width: 150,
      render: (record) => (
        <Space size="small">
          <Tooltip title="庫存調整">
            <Button type="primary" size="small" icon="✏️" />
          </Tooltip>
          <Tooltip title="異動記錄">
            <Button 
              size="small" 
              icon="📋"
              onClick={() => {
                setSelectedRecord(record);
                setLogDrawerVisible(true);
              }}
            />
          </Tooltip>
        </Space>
      )
    }
  ];

  const mockLogs = [
    { id: 1, type: 'PURCHASE_IN', quantity: 50, unitPrice: 1000, totalPrice: 50000, reference: 'PO20250001', notes: '進貨', createdAt: '2025-01-15T10:00:00Z', user: { username: 'admin' } },
    { id: 2, type: 'SALES_OUT', quantity: -10, unitPrice: 1200, totalPrice: 12000, reference: 'SO20250001', notes: '銷貨', createdAt: '2025-01-14T15:30:00Z', user: { username: 'user1' } },
    { id: 3, type: 'ADJUSTMENT', quantity: 5, unitPrice: 1000, totalPrice: 5000, reference: '', notes: '盤點調整', createdAt: '2025-01-13T09:15:00Z', user: { username: 'admin' } }
  ];

  const logColumns = [
    { 
      title: '時間', 
      dataIndex: 'createdAt', 
      key: 'createdAt', 
      width: 150,
      render: (date) => new Date(date).toLocaleString()
    },
    { 
      title: '類型', 
      dataIndex: 'type', 
      key: 'type', 
      width: 100,
      render: (type) => {
        const typeMap = {
          'PURCHASE_IN': { color: 'green', text: '進貨' },
          'SALES_OUT': { color: 'red', text: '銷貨' },
          'ADJUSTMENT': { color: 'blue', text: '調整' },
          'DAMAGE': { color: 'orange', text: '損壞' },
          'RETURN': { color: 'purple', text: '退貨' }
        };
        const config = typeMap[type] || { color: 'default', text: type };
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    { 
      title: '數量', 
      dataIndex: 'quantity', 
      key: 'quantity', 
      width: 80,
      render: (quantity, record) => (
        <span style={{ 
          color: record.type === 'SALES_OUT' || record.type === 'DAMAGE' ? '#ff4d4f' : '#52c41a'
        }}>
          {record.type === 'SALES_OUT' || record.type === 'DAMAGE' ? '' : '+'}{quantity}
        </span>
      )
    },
    { 
      title: '單價', 
      dataIndex: 'unitPrice', 
      key: 'unitPrice', 
      width: 100,
      render: (price) => price ? `NT$ ${price.toLocaleString()}` : '-'
    },
    { 
      title: '總價', 
      dataIndex: 'totalPrice', 
      key: 'totalPrice', 
      width: 100,
      render: (price) => price ? `NT$ ${price.toLocaleString()}` : '-'
    },
    { title: '參考單號', dataIndex: 'reference', key: 'reference', width: 120 },
    { title: '備註', dataIndex: 'notes', key: 'notes' },
    { title: '操作人', dataIndex: ['user', 'username'], key: 'user', width: 100 }
  ];

  return (
    <div>
      <Title level={2}>📦 庫存管理</Title>
      <Paragraph>庫存查詢、調整、異動記錄管理</Paragraph>
      
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic title="總商品數" value={1250} prefix="📊" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="總庫存數量" value={15680} prefix="📊" />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="總庫存價值" value={12500000} prefix="NT$" formatter={(value) => Number(value).toLocaleString()} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="低庫存商品" value={12} prefix="⚠️" valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
      </Row>

      <Card>
        <Table
          columns={columns}
          dataSource={mockInventoryData}
          rowKey="id"
          pagination={false}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Drawer
        title={`${selectedRecord?.product.name} - 異動記錄`}
        placement="right"
        width={800}
        open={logDrawerVisible}
        onClose={() => setLogDrawerVisible(false)}
      >
        <Table
          columns={logColumns}
          dataSource={mockLogs}
          rowKey="id"
          pagination={false}
          scroll={{ y: 400 }}
        />
      </Drawer>
    </div>
  );
};

// 銷貨管理組件
const SalesDemo = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const columns = [
    { title: '銷貨單號', dataIndex: 'orderNo', key: 'orderNo', width: 120, fixed: 'left' },
    { title: '客戶', dataIndex: ['customer', 'name'], key: 'customer', width: 120 },
    { title: '銷貨日期', dataIndex: 'orderDate', key: 'orderDate', width: 100, render: (date) => new Date(date).toLocaleDateString() },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status', 
      width: 80,
      render: (status) => <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
    },
    { 
      title: '總金額', 
      dataIndex: 'totalAmount', 
      key: 'totalAmount', 
      width: 100,
      render: (amount) => `NT$ ${amount.toLocaleString()}`
    },
    { 
      title: '建立時間', 
      dataIndex: 'createdAt', 
      key: 'createdAt', 
      width: 150,
      render: (date) => new Date(date).toLocaleString()
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (record) => (
        <Space size="small">
          <Tooltip title="查看">
            <Button
              type="text"
              icon="👁️"
              onClick={() => {
                setSelectedOrder(record);
                setDrawerVisible(true);
              }}
            />
          </Tooltip>
          <Tooltip title="編輯">
            <Button type="text" icon="✏️" />
          </Tooltip>
          <Tooltip title="出貨">
            <Button type="text" icon="🚚" />
          </Tooltip>
        </Space>
      )
    }
  ];

  const stats = {
    total: mockSalesData.length,
    pending: mockSalesData.filter(o => o.status === 'PENDING').length,
    confirmed: mockSalesData.filter(o => o.status === 'CONFIRMED').length,
    shipped: mockSalesData.filter(o => o.status === 'SHIPPED').length,
    delivered: mockSalesData.filter(o => o.status === 'DELIVERED').length,
    totalAmount: mockSalesData.reduce((sum, order) => sum + order.totalAmount, 0)
  };

  return (
    <div>
      <Title level={2}>🛒 銷貨管理</Title>
      <Paragraph>銷貨單建立、出貨、送達確認</Paragraph>
      
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={4}>
          <Card>
            <Statistic title="總銷貨單數" value={stats.total} />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic title="待處理" value={stats.pending} valueStyle={{ color: '#fa8c16' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic title="已確認" value={stats.confirmed} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic title="已出貨" value={stats.shipped} valueStyle={{ color: '#722ed1' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic title="已送達" value={stats.delivered} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card>
            <Statistic title="總金額" value={stats.totalAmount} prefix="NT$" />
          </Card>
        </Col>
      </Row>

      <Card>
        <Table
          columns={columns}
          dataSource={mockSalesData}
          rowKey="id"
          pagination={false}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Drawer
        title="銷貨單詳情"
        placement="right"
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        width={600}
      >
        {selectedOrder && (
          <div>
            <Card size="small" style={{ marginBottom: 16 }}>
              <p><strong>銷貨單號：</strong>{selectedOrder.orderNo}</p>
              <p><strong>客戶：</strong>{selectedOrder.customer.name}</p>
              <p><strong>銷貨日期：</strong>{new Date(selectedOrder.orderDate).toLocaleDateString()}</p>
              <p><strong>狀態：</strong>
                <Tag color={getStatusColor(selectedOrder.status)}>
                  {getStatusText(selectedOrder.status)}
                </Tag>
              </p>
              <p><strong>總金額：</strong>NT$ {selectedOrder.totalAmount.toLocaleString()}</p>
            </Card>
            <Card size="small" title="銷貨明細">
              <Table
                dataSource={[
                  { id: 1, product: { code: 'P001', name: '商品A' }, quantity: 10, unitPrice: 1200, totalPrice: 12000, shippedQty: 10 },
                  { id: 2, product: { code: 'P002', name: '商品B' }, quantity: 5, unitPrice: 800, totalPrice: 4000, shippedQty: 5 }
                ]}
                rowKey="id"
                pagination={false}
                size="small"
                columns={[
                  { title: '商品代碼', dataIndex: ['product', 'code'], key: 'code' },
                  { title: '商品名稱', dataIndex: ['product', 'name'], key: 'name' },
                  { title: '數量', dataIndex: 'quantity', key: 'quantity' },
                  { title: '單價', dataIndex: 'unitPrice', key: 'unitPrice', render: (price) => `NT$ ${price}` },
                  { title: '總價', dataIndex: 'totalPrice', key: 'totalPrice', render: (price) => `NT$ ${price}` },
                  { title: '已出數量', dataIndex: 'shippedQty', key: 'shippedQty' }
                ]}
              />
            </Card>
          </div>
        )}
      </Drawer>
    </div>
  );
};

// 採購管理組件
const PurchaseDemo = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [drawerVisible, setDrawerVisible] = useState(false);

  const columns = [
    { title: '採購單號', dataIndex: 'orderNo', key: 'orderNo', width: 120, fixed: 'left' },
    { title: '供應商', dataIndex: ['supplier', 'name'], key: 'supplier', width: 120 },
    { title: '採購日期', dataIndex: 'orderDate', key: 'orderDate', width: 100, render: (date) => new Date(date).toLocaleDateString() },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status', 
      width: 80,
      render: (status) => <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
    },
    { 
      title: '總金額', 
      dataIndex: 'totalAmount', 
      key: 'totalAmount', 
      width: 100,
      render: (amount) => `NT$ ${amount.toLocaleString()}`
    },
    { 
      title: '建立時間', 
      dataIndex: 'createdAt', 
      key: 'createdAt', 
      width: 150,
      render: (date) => new Date(date).toLocaleString()
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (record) => (
        <Space size="small">
          <Tooltip title="查看">
            <Button
              type="text"
              icon="👁️"
              onClick={() => {
                setSelectedOrder(record);
                setDrawerVisible(true);
              }}
            />
          </Tooltip>
          <Tooltip title="編輯">
            <Button type="text" icon="✏️" />
          </Tooltip>
          <Tooltip title="收貨">
            <Button type="text" icon="📦" />
          </Tooltip>
        </Space>
      )
    }
  ];

  const stats = {
    total: mockPurchaseData.length,
    pending: mockPurchaseData.filter(o => o.status === 'PENDING').length,
    confirmed: mockPurchaseData.filter(o => o.status === 'CONFIRMED').length,
    received: mockPurchaseData.filter(o => o.status === 'RECEIVED').length,
    totalAmount: mockPurchaseData.reduce((sum, order) => sum + order.totalAmount, 0)
  };

  return (
    <div>
      <Title level={2}>🛍️ 採購管理</Title>
      <Paragraph>採購單建立、收貨處理</Paragraph>
      
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic title="總採購單數" value={stats.total} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="待處理" value={stats.pending} valueStyle={{ color: '#fa8c16' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已確認" value={stats.confirmed} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="已收貨" value={stats.received} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
      </Row>

      <Card>
        <Table
          columns={columns}
          dataSource={mockPurchaseData}
          rowKey="id"
          pagination={false}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Drawer
        title="採購單詳情"
        placement="right"
        open={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        width={600}
      >
        {selectedOrder && (
          <div>
            <Card size="small" style={{ marginBottom: 16 }}>
              <p><strong>採購單號：</strong>{selectedOrder.orderNo}</p>
              <p><strong>供應商：</strong>{selectedOrder.supplier.name}</p>
              <p><strong>採購日期：</strong>{new Date(selectedOrder.orderDate).toLocaleDateString()}</p>
              <p><strong>狀態：</strong>
                <Tag color={getStatusColor(selectedOrder.status)}>
                  {getStatusText(selectedOrder.status)}
                </Tag>
              </p>
              <p><strong>總金額：</strong>NT$ {selectedOrder.totalAmount.toLocaleString()}</p>
            </Card>
            <Card size="small" title="採購明細">
              <Table
                dataSource={[
                  { id: 1, product: { code: 'P001', name: '商品A' }, quantity: 100, unitPrice: 1000, totalPrice: 100000, receivedQty: 100 },
                  { id: 2, product: { code: 'P002', name: '商品B' }, quantity: 50, unitPrice: 500, totalPrice: 25000, receivedQty: 50 }
                ]}
                rowKey="id"
                pagination={false}
                size="small"
                columns={[
                  { title: '商品代碼', dataIndex: ['product', 'code'], key: 'code' },
                  { title: '商品名稱', dataIndex: ['product', 'name'], key: 'name' },
                  { title: '數量', dataIndex: 'quantity', key: 'quantity' },
                  { title: '單價', dataIndex: 'unitPrice', key: 'unitPrice', render: (price) => `NT$ ${price}` },
                  { title: '總價', dataIndex: 'totalPrice', key: 'totalPrice', render: (price) => `NT$ ${price}` },
                  { title: '已收數量', dataIndex: 'receivedQty', key: 'receivedQty' }
                ]}
              />
            </Card>
          </div>
        )}
      </Drawer>
    </div>
  );
};

// 系統功能展示組件
const SystemFeatures = () => {
  const features = [
    {
      icon: '📊',
      title: '儀表板',
      description: '系統概覽和關鍵指標展示',
      features: ['實時統計數據', '圖表分析', '低庫存預警', '最近交易記錄']
    },
    {
      icon: '📦',
      title: '庫存管理',
      description: '庫存查詢、調整、異動記錄管理',
      features: ['庫存查詢', '庫存調整', '異動記錄', '低庫存預警']
    },
    {
      icon: '🛒',
      title: '銷貨管理',
      description: '銷貨單建立、出貨、送達確認',
      features: ['銷貨單建立', '出貨處理', '送達確認', '銷貨報表']
    },
    {
      icon: '🛍️',
      title: '採購管理',
      description: '採購單建立、收貨處理',
      features: ['採購單建立', '收貨處理', '供應商管理', '採購報表']
    },
    {
      icon: '🏢',
      title: '基礎資料',
      description: '商品、供應商、客戶、倉庫管理',
      features: ['商品管理', '供應商管理', '客戶管理', '倉庫管理']
    },
    {
      icon: '📋',
      title: '報表功能',
      description: '各種業務報表生成和匯出',
      features: ['銷貨報表', '採購報表', '庫存報表', '財務報表']
    }
  ];

  return (
    <div className="demo-section">
      <Title level={3}>🚀 系統功能特色</Title>
      <div className="demo-features">
        {features.map((feature, index) => (
          <div key={index} className="demo-feature-card">
            <div className="demo-feature-icon">{feature.icon}</div>
            <Title level={4}>{feature.title}</Title>
            <Paragraph>{feature.description}</Paragraph>
            <ul className="demo-feature-list">
              {feature.features.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// 技術架構組件
const TechStack = () => {
  const techStack = [
    'React 18', 'TypeScript', 'Ant Design', 'Vite', 'Node.js', 'Express', 
    'Prisma', 'SQLite', 'JWT', 'Zustand', 'Day.js', 'Chart.js'
  ];

  return (
    <div className="demo-section">
      <Title level={3}>⚙️ 技術架構</Title>
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card title="前端技術" style={{ height: 200 }}>
            <List
              dataSource={['React 18 - 現代化UI框架', 'TypeScript - 類型安全', 'Ant Design - 企業級UI組件', 'Vite - 快速建構工具']}
              renderItem={item => <List.Item>{item}</List.Item>}
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="後端技術" style={{ height: 200 }}>
            <List
              dataSource={['Node.js - 伺服器運行環境', 'Express - Web框架', 'Prisma - 資料庫ORM', 'SQLite - 輕量級資料庫']}
              renderItem={item => <List.Item>{item}</List.Item>}
            />
          </Card>
        </Col>
      </Row>
      <div className="demo-tech-stack">
        {techStack.map((tech, index) => (
          <span key={index} className="demo-tech-item">{tech}</span>
        ))}
      </div>
    </div>
  );
};

// 主應用組件
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardDemo />;
      case 'inventory':
        return <InventoryDemo />;
      case 'sales':
        return <SalesDemo />;
      case 'purchase':
        return <PurchaseDemo />;
      case 'features':
        return <SystemFeatures />;
      case 'tech':
        return <TechStack />;
      default:
        return (
          <div>
            <div className="demo-hero">
              <Title level={2}>進銷存管理系統</Title>
              <Paragraph>現代化企業管理解決方案</Paragraph>
              <Space size="large">
                <Button type="primary" size="large" onClick={() => setCurrentPage('dashboard')}>
                  查看儀表板
                </Button>
                <Button size="large" onClick={() => setCurrentPage('features')}>
                  功能特色
                </Button>
              </Space>
            </div>
            
            <SystemFeatures />
            <TechStack />
            
            <div className="demo-section">
              <Title level={3}>📱 系統截圖</Title>
              <div className="demo-screenshots">
                <div className="demo-screenshot">
                  <div className="demo-screenshot-placeholder">📊</div>
                  <Title level={4}>儀表板</Title>
                </div>
                <div className="demo-screenshot">
                  <div className="demo-screenshot-placeholder">📦</div>
                  <Title level={4}>庫存管理</Title>
                </div>
                <div className="demo-screenshot">
                  <div className="demo-screenshot-placeholder">🛒</div>
                  <Title level={4}>銷貨管理</Title>
                </div>
                <div className="demo-screenshot">
                  <div className="demo-screenshot-placeholder">🛍️</div>
                  <Title level={4}>採購管理</Title>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="demo-container">
      <div className="demo-header">
        <div className="demo-header-content">
          <div className="demo-logo">
            <span style={{ fontSize: 32 }}>🏢</span>
            <Title level={3} style={{ margin: 0, color: '#1890ff' }}>進銷存管理系統</Title>
          </div>
          <nav className="demo-nav">
            <a 
              href="#" 
              className={currentPage === 'home' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
            >
              首頁
            </a>
            <a 
              href="#" 
              className={currentPage === 'dashboard' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}
            >
              儀表板
            </a>
            <a 
              href="#" 
              className={currentPage === 'inventory' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('inventory'); }}
            >
              庫存管理
            </a>
            <a 
              href="#" 
              className={currentPage === 'sales' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('sales'); }}
            >
              銷貨管理
            </a>
            <a 
              href="#" 
              className={currentPage === 'purchase' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('purchase'); }}
            >
              採購管理
            </a>
            <a 
              href="#" 
              className={currentPage === 'features' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('features'); }}
            >
              功能特色
            </a>
            <a 
              href="#" 
              className={currentPage === 'tech' ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); setCurrentPage('tech'); }}
            >
              技術架構
            </a>
          </nav>
        </div>
      </div>
      
      <div className="demo-main">
        {renderPage()}
      </div>
      
      <div className="demo-footer">
        <Paragraph>© 2025 進銷存管理系統 DEMO - 展示版本</Paragraph>
      </div>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
