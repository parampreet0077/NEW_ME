export type CertificateAssetType = 'official-certificate' | 'course-reference';

export type CertificateTheme =
  | 'mongodb'
  | 'python'
  | 'dcsc'
  | 'cpp-iit'
  | 'thiranex-fullstack'
  | 'thiranex-cyber';

export interface CertificateItem {
  readonly id: string;
  readonly slug: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly issuer: string;
  readonly organization: string;
  readonly image: string;
  readonly assetType: CertificateAssetType;
  readonly theme: CertificateTheme;
  readonly certificateStatus: string;
  readonly shortDescription: string;
  readonly aboutDescription: string;
  readonly detailedDescription: string;
  readonly learningPoints: readonly string[];
  readonly officialNote?: string;
  readonly verifiedDetails?: {
    readonly issueDate?: string;
    readonly credentialId?: string;
    readonly score?: string;
    readonly credits?: string;
    readonly duration?: string;
  };
}
