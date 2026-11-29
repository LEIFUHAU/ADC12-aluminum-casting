import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        background: '#0e0e0e',
        color: '#f2f2f2',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif",
      }}
    >
      <div style={{ maxWidth: 640, width: '100%' }}>
        <p
          style={{
            fontSize: 13,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#b08d57',
            marginBottom: 18,
          }}
        >
          Foshan Hongmingrui Precision Casting
        </p>

        <h1 style={{ fontSize: 44, lineHeight: 1.15, margin: '0 0 14px' }}>
          Page not found
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: '#b9b9b9', margin: '0 0 10px' }}>
          The page you are looking for has moved or no longer exists. The homepage has our ADC12
          die casting capabilities, materials, process and contact details.
        </p>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: '#8f8f8f', margin: '0 0 28px' }}>
          页面不存在或已移动。首页包含 ADC12 铝合金压铸的工艺能力、材料参数与联系方式。
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link
            href="/en"
            style={{
              display: 'inline-block',
              padding: '13px 22px',
              background: '#b08d57',
              color: '#111',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Back to homepage
          </Link>
          <Link
            href="/zh"
            style={{
              display: 'inline-block',
              padding: '13px 22px',
              border: '1px solid #3a3a3a',
              color: '#ddd',
              textDecoration: 'none',
              fontSize: 14,
            }}
          >
            返回中文首页
          </Link>
          <a
            href="https://wa.me/8613431681201"
            style={{
              display: 'inline-block',
              padding: '13px 22px',
              border: '1px solid #3a3a3a',
              color: '#ddd',
              textDecoration: 'none',
              fontSize: 14,
            }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
