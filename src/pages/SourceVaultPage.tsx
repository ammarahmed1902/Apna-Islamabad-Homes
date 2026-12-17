import { FormEvent, useMemo, useState } from 'react';
import { ExternalLink, Image, Lock, LogOut, Search, ShieldCheck } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { ALL_PROPERTIES } from '../data';
import { PROPERTY_SOURCE_DETAILS, SOURCE_DATASET_NOTE } from '../admin/propertySourceRegistry';
import { PROPERTY_IMAGE_AUDIT_BY_PROPERTY_ID, PROPERTY_IMAGE_AUDIT_MANIFEST } from '../admin/propertyImageAuditManifest';
import { IMPORT_SOURCE_REPORTS, IMPORTED_PROPERTY_SOURCE_AUDIT } from '../admin/importedPropertySourceAudit';
import {
  clearAdminSession,
  createAdminSession,
  readAdminSession,
  verifyAdminCredentials,
  type AdminSession,
} from '../lib/adminAuth';

export default function SourceVaultPage() {
  const [session, setSession] = useState<AdminSession | null>(() => readAdminSession());
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const propertyById = useMemo(() => new Map(ALL_PROPERTIES.map(property => [property.id, property])), []);
  const filteredSources = useMemo(() => {
    const term = query.trim().toLowerCase();
    const importedSourceDetails = IMPORTED_PROPERTY_SOURCE_AUDIT.map(source => {
      const property = propertyById.get(source.propertyId);
      const firstImage = source.imageAttempts.find(attempt => attempt.ok);
      return {
        propertyId: source.propertyId,
        publicTitle: property?.title ?? `Imported property ${source.externalListingId}`,
        listingTitle: property?.title ?? `Imported property ${source.externalListingId}`,
        externalListingId: source.externalListingId,
        requestedArea: property?.location ?? 'Imported listing',
        sourcePropertyType: property?.type ?? 'Property',
        sourceWebsite: source.sourceWebsite,
        sourceSearchUrl: source.sourcePageUrl,
        listingUrl: source.listingUrl,
        listingStatus: 200,
        collectedAt: PROPERTY_IMAGE_AUDIT_MANIFEST.generatedAt,
        agencyName: property && 'agentName' in property ? property.agentName : '',
        contactName: property && 'contactInfo' in property ? property.contactInfo : '',
        sourceImageUrl: firstImage?.sourceImageUrl ?? '',
        originalCoverPhotoUrl: firstImage?.sourceImageUrl ?? '',
        publicImage: property?.image ?? '',
        imagePermissionStatus: source.imageAuditStatus === 'clean_original'
          ? 'Exact source image downloaded locally and available for public display.'
          : 'No exact source image is available locally. Public display is blocked.',
      };
    });
    const sourceDetails = [...importedSourceDetails, ...PROPERTY_SOURCE_DETAILS];
    if (!term) return sourceDetails;
    return sourceDetails.filter(source => {
      const property = propertyById.get(source.propertyId);
      return [
        source.publicTitle,
        source.listingTitle,
        source.externalListingId,
        source.requestedArea,
        source.sourcePropertyType,
        property?.location,
        property?.price,
      ].filter(Boolean).some(value => String(value).toLowerCase().includes(term));
    });
  }, [propertyById, query]);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setChecking(true);
    setError('');
    try {
      const valid = await verifyAdminCredentials(username, password);
      if (!valid) {
        setError('Invalid admin username or password.');
        return;
      }
      setSession(createAdminSession(username));
      setPassword('');
    } finally {
      setChecking(false);
    }
  };

  const handleLogout = () => {
    clearAdminSession();
    setSession(null);
    setUsername('');
    setPassword('');
  };

  if (!session) {
    return (
      <main className="min-h-screen bg-[#0A2342] flex items-center justify-center px-4 py-12">
        <PageMeta title="Secure Source Vault" description="Secure admin-only listing source reference area." />
        <section className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <div className="w-14 h-14 rounded-2xl bg-[#D4AF37] text-[#0A2342] flex items-center justify-center mb-5">
            <Lock size={24} />
          </div>
          <p className="text-gold-ink text-xs font-semibold uppercase tracking-[0.18em] mb-2">Admin Only</p>
          <h1 className="font-poppins text-2xl font-bold text-[#0A2342] mb-2">Secure Source Vault</h1>
          <p className="text-sm text-gray-500 mb-6">Sign in with an admin account to view internal listing source references.</p>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label htmlFor="source-vault-username" className="block text-sm font-semibold text-[#0A2342] mb-1.5">Username</label>
              <input
                id="source-vault-username"
                className="input-field"
                value={username}
                onChange={event => setUsername(event.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label htmlFor="source-vault-password" className="block text-sm font-semibold text-[#0A2342] mb-1.5">Password</label>
              <input
                id="source-vault-password"
                type="password"
                className="input-field"
                value={password}
                onChange={event => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            {error && <p role="alert" className="text-sm text-red-700 bg-red-50 rounded-xl p-3">{error}</p>}
            <button type="submit" className="btn-gold w-full justify-center" disabled={checking}>
              <ShieldCheck size={16} /> {checking ? 'Checking...' : 'Login as Admin'}
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F9FB]">
      <PageMeta title="Secure Source Vault" description="Admin-only listing source information." />
      <header className="bg-[#0A2342] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.18em] mb-2">Admin Source Reference</p>
            <h1 className="font-poppins text-2xl md:text-3xl font-bold">Secure Source Vault</h1>
            <p className="text-white/70 text-sm mt-2 max-w-3xl">{SOURCE_DATASET_NOTE} {PROPERTY_IMAGE_AUDIT_MANIFEST.policy} Import sources checked: {IMPORT_SOURCE_REPORTS.length}.</p>
          </div>
          <button type="button" onClick={handleLogout} className="btn-outline-gold justify-center bg-transparent">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="font-poppins font-bold text-[#0A2342] text-lg">Property Source Records</h2>
                <p className="text-gray-500 text-sm mt-1">Logged in as {session.username} with admin role. These references are not shown on public pages.</p>
              </div>
              <label className="relative block w-full md:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                <input
                  className="input-field pl-10"
                  placeholder="Search title, area or ID"
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  aria-label="Search source records"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-5">
            {filteredSources.map(source => {
              const property = propertyById.get(source.propertyId);
              const audit = PROPERTY_IMAGE_AUDIT_BY_PROPERTY_ID.get(source.propertyId);
              const importedAudit = IMPORTED_PROPERTY_SOURCE_AUDIT.find(item => item.propertyId === source.propertyId);
              const auditStatus = audit?.imageAuditStatus ?? importedAudit?.imageAuditStatus;
              const approvedImage = audit?.imageAuditStatus === 'clean_original' ? audit.selected?.localPath : source.publicImage;
              return (
                <article key={source.propertyId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="grid lg:grid-cols-[180px_1fr] gap-5">
                    <div className="rounded-xl overflow-hidden bg-gray-100 aspect-[4/3] flex items-center justify-center text-center p-4">
                      {approvedImage ? (
                        <img src={approvedImage} alt="Approved original source property media" className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div>
                          <p className="font-poppins font-semibold text-[#0A2342] text-sm">No public image</p>
                          <p className="text-xs text-gray-500 mt-1">Awaiting clean original source file</p>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="badge-gold">Property #{source.propertyId}</span>
                        <span className="badge bg-[#0A2342] text-white">Admin Role Only</span>
                        <span className="badge bg-gray-100 text-[#0A2342]">Listing ID {source.externalListingId}</span>
                        <span className="badge bg-amber-100 text-amber-800">{auditStatus?.replace(/_/g, ' ') ?? 'not audited'}</span>
                      </div>
                      <h3 className="font-poppins font-bold text-[#0A2342] text-lg mb-1">{source.publicTitle}</h3>
                      <p className="text-sm text-gray-500 mb-4">{property?.location} | {property?.price} | {property?.type}</p>

                      <dl className="grid md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Original listing title</dt>
                          <dd className="text-gray-600 break-words">{source.listingTitle}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Source website</dt>
                          <dd className="text-gray-600">{source.sourceWebsite}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Requested area</dt>
                          <dd className="text-gray-600">{source.requestedArea}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Original property type</dt>
                          <dd className="text-gray-600">{source.sourcePropertyType}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Agency / contact</dt>
                          <dd className="text-gray-600">{source.agencyName} / {source.contactName}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#0A2342]">Collected</dt>
                          <dd className="text-gray-600">{new Date(source.collectedAt).toLocaleString()}</dd>
                        </div>
                      </dl>

                      <p className="mt-4 text-xs leading-relaxed text-amber-700 bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-2">
                        <Image size={14} className="shrink-0 mt-0.5" />
                        <span>{audit?.selected ? `Exact source file saved at ${audit.selected.localPath}. SHA-256: ${audit.selected.sha256}. Public use remains blocked until clean visual review passes.` : 'No exact source image is available locally. Public display is blocked; do not use replacements, stock images, AI images, or edited images.'}</span>
                      </p>

                      <div className="flex flex-wrap gap-3 mt-4">
                        <a href={source.listingUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-navy text-sm py-2 px-4">
                          Listing URL <ExternalLink size={14} />
                        </a>
                        <a href={source.sourceImageUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-navy text-sm py-2 px-4">
                          Source Image <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
