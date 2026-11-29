/**
 * 온오프마케팅(onoff.icrm.co.kr) 개인정보처리방침 — 광고·상담·회원 서비스 공통 안내
 * 사업자 정보는 GNUBoard _site.config.php 와 동일 기준으로 유지합니다.
 */

export const PRIVACY_POLICY_META = {
  companyName: '온오프마케팅',
  representative: '김에리사',
  businessNo: '554-08-02817',
  address: '서울특별시 서초구 강남대로 479, 185호',
  phone: '0503-6982-1200',
  email: 'jong8040@gmail.com',
  privacyOfficer: '김에리사',
  effectiveDate: '2026년 11월 29일',
  siteUrl: 'https://onoff.icrm.co.kr',
} as const;

export interface PrivacySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_POLICY_SECTIONS: PrivacySection[] = [
  {
    id: 'intro',
    title: '총칙',
    paragraphs: [
      `${PRIVACY_POLICY_META.companyName}(이하 "회사")는 「개인정보 보호법」 등 관련 법령을 준수하며, 이용자의 개인정보를 보호합니다.`,
      '본 방침은 회사가 운영하는 온오프마케팅 웹사이트(onoff.icrm.co.kr, ONOFF Builder 공식 사이트) 및 온라인 상담·회원 서비스에 적용됩니다.',
    ],
  },
  {
    id: 'items',
    title: '1. 수집하는 개인정보 항목',
    paragraphs: ['회사는 서비스 제공 및 마케팅 목적에 필요한 최소한의 개인정보를 수집합니다.'],
    bullets: [
      '상담·문의: 이름, 연락처(전화번호), 이메일(선택), 회사명(선택), 문의 내용, 상담 채널(전화·화상상담 등), 관심 서비스',
      '회원 가입·로그인: 아이디, 비밀번호, 이름, 연락처, 이메일 (그누보드 회원 기능 이용 시)',
      '서비스 이용·보안: IP 주소, 접속 일시, 쿠키, 기기·브라우저 정보, 서비스 이용 기록',
      '광고·분석: Meta(페이스북)·Instagram 광고 성과 측정, Google Tag Manager·Google Analytics 4(GA4)를 통한 방문·전환 분석 데이터(식별 정보는 광고 플랫폼 정책에 따름)',
    ],
  },
  {
    id: 'purpose',
    title: '2. 수집 및 이용 목적',
    bullets: [
      '상담·문의 접수, 연락·일정 조율, 견적·서비스 안내',
      '회원 인증, 포인트·교육·CRM 연계 등 회원 서비스 제공',
      '서비스 품질 개선, 부정 이용 방지, 고객 지원',
      '온라인 광고 집행·효과 측정, 리타겟팅, 통계 분석(동의·법령 범위 내)',
      '관련 법령에 따른 의무 이행',
    ],
  },
  {
    id: 'retention',
    title: '3. 보유 및 이용 기간',
    paragraphs: [
      '원칙적으로 개인정보 수집·이용 목적이 달성되면 지체 없이 파기합니다. 다만 아래에 해당하면 해당 기간 동안 보관합니다.',
    ],
    bullets: [
      '상담·문의 기록: 상담 종료 후 1년(분쟁 대비·서비스 이력 확인 목적, 내부 정책에 따라 조정 가능)',
      '회원 정보: 회원 탈퇴 시까지 (관계 법령에 따른 보관 예외 적용)',
      '접속 로그: 통신비밀보호법 등 관련 규정에 따른 기간',
      '광고·분석 로그: 수집 목적 달성 시 또는 이용자 요청·설정에 따라 삭제',
    ],
  },
  {
    id: 'third-party',
    title: '4. 개인정보의 제3자 제공',
    paragraphs: [
      '회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다.',
      '다만 이용자의 동의가 있거나 법령에 근거가 있는 경우에 한해 제공할 수 있습니다.',
    ],
  },
  {
    id: 'entrust',
    title: '5. 개인정보 처리 위탁',
    paragraphs: [
      '원활한 서비스 제공을 위해 아래와 같이 일부 업무를 위탁할 수 있습니다. 위탁 시 수탁자·위탁 업무를 본 방침에 고지합니다.',
    ],
    bullets: [
      '호스팅·시스템 운영: 웹사이트 호스팅 및 인프라 유지',
      '이메일·알림: 문의 알림 및 서비스 안내(사용 시)',
      '광고·분석: Meta Platforms(Facebook·Instagram 광고), Google LLC(태그 관리·GA4 분석) — 픽셀·태그를 통한 집계·전환 측정, 개인 식별 최소화',
    ],
  },
  {
    id: 'overseas',
    title: '6. 국외 이전(해당 시)',
    paragraphs: [
      'Meta·Google 등 해외 사업자의 광고·분석 도구를 사용하는 경우, 해당 사업자의 개인정보 처리 방침 및 이용 약관에 따라 정보가 국외 서버에서 처리될 수 있습니다.',
      '이용자는 브라우저·광고 설정 및 쿠키 거부 등을 통해 일부 수집을 제한할 수 있습니다.',
    ],
  },
  {
    id: 'rights',
    title: '7. 정보주체의 권리',
    paragraphs: ['이용자는 언제든지 아래 권리를 행사할 수 있으며, 회사는 관련 법령에 따라 지체 없이 조치합니다.'],
    bullets: [
      '개인정보 열람·정정·삭제·처리 정지 요구',
      '동의 철회(동의를 통해 수집한 경우)',
    ],
  },
  {
    id: 'cookies',
    title: '8. 쿠키 및 광고 식별자',
    paragraphs: [
      '회사는 맞춤 서비스·로그인 유지·광고 성과 측정을 위해 쿠키 및 유사 기술을 사용할 수 있습니다.',
      '브라우저 설정에서 쿠키 저장을 거부할 수 있으나, 일부 기능(로그인·상담 폼·광고 최적화 측정 등) 이용에 제한이 있을 수 있습니다.',
    ],
  },
  {
    id: 'officer',
    title: '9. 개인정보 보호책임자',
    paragraphs: [
      `문의·권리 행사는 아래 연락처로 해 주세요.`,
    ],
    bullets: [
      `회사명: ${PRIVACY_POLICY_META.companyName}`,
      `대표자: ${PRIVACY_POLICY_META.representative}`,
      `개인정보 보호책임자: ${PRIVACY_POLICY_META.privacyOfficer}`,
      `사업자등록번호: ${PRIVACY_POLICY_META.businessNo}`,
      `주소: ${PRIVACY_POLICY_META.address}`,
      `전화: ${PRIVACY_POLICY_META.phone}`,
      `이메일: ${PRIVACY_POLICY_META.email}`,
    ],
  },
  {
    id: 'changes',
    title: '10. 방침 변경',
    paragraphs: [
      '본 개인정보처리방침이 변경되는 경우 웹사이트 공지 또는 본 페이지를 통해 안내합니다.',
      `시행일: ${PRIVACY_POLICY_META.effectiveDate}`,
    ],
  },
];