import { Link } from 'react-router-dom';
import { PRIVACY_POLICY_META, PRIVACY_POLICY_SECTIONS } from '../data/privacyPolicy';
import { Container } from '../components/ui/Container';
import { FadeIn } from '../components/ui/FadeIn';
import { SectionHeading, SectionKicker, LeadText } from '../components/ui/Typography';

export function PrivacyPolicyPage() {
  return (
    <section className="border-t border-slate-200 bg-white py-14 sm:py-20" aria-labelledby="privacy-heading">
      <Container>
        <FadeIn>
          <div className="max-w-[800px]">
            <SectionKicker>개인정보처리방침</SectionKicker>
            <SectionHeading id="privacy-heading" className="mt-2">
              {PRIVACY_POLICY_META.companyName} 개인정보처리방침
            </SectionHeading>
            <LeadText className="mt-3 text-slate-600">
              온라인 상담·회원 서비스·광고(메타·구글 분석 포함) 이용 시 적용되는 개인정보 수집·이용·보관 안내입니다.
            </LeadText>
            <p className="mt-4 text-[13px] text-slate-500">
              시행일: {PRIVACY_POLICY_META.effectiveDate} · 문의:{' '}
              <a
                href={`mailto:${PRIVACY_POLICY_META.email}`}
                className="font-medium text-blue-600 hover:text-blue-700"
              >
                {PRIVACY_POLICY_META.email}
              </a>
            </p>
          </div>

          <article className="mt-12 max-w-[800px] space-y-10">
            {PRIVACY_POLICY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="text-[18px] font-bold text-slate-950">{section.title}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-slate-600">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                  {section.bullets ? (
                    <ul className="list-disc space-y-2 pl-5 marker:text-blue-600">
                      {section.bullets.map((item) => (
                        <li key={item.slice(0, 48)}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}
          </article>

          <p className="mt-14 text-[14px] text-slate-500">
            <Link to="/contact" className="font-semibold text-blue-600 hover:text-blue-700">
              상담하기
            </Link>
            {' · '}
            <Link to="/" className="font-semibold text-blue-600 hover:text-blue-700">
              홈으로
            </Link>
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}