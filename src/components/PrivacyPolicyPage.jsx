import { PRIVACY_DOC } from '../data/siteData';
import { LegalDocPage } from './LegalDocPage';

export function PrivacyPolicyPage() {
  return <LegalDocPage doc={PRIVACY_DOC} />;
}
