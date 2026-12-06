<script setup>
  const issuerLogos = {
    freeCodeCamp: '/logos/freecodecamp.svg',
    'APIsec University': '/logos/apisec-university.png',
    Snyk: '/logos/snyk.svg',
    'The Linux Foundation': '/logos/linux-foundation.svg',
  };

  const certificates = [
    {
      name: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      issued: 'June 2026',
      file: '/certificates/Responsive Web Design - Freecodecamp.pdf',
      verifyUrl:
        'https://freecodecamp.org/certification/lukasoli4/responsive-web-design-v9',
    },
    {
      name: 'Securing API Servers',
      issuer: 'APIsec University',
      issued: 'May 2026',
      file: '/certificates/Securing API Servers - APIsec.pdf',
    },
    {
      name: 'Getting Started in API Pen-Testing',
      issuer: 'APIsec University',
      issued: 'May 2026',
      file: '/certificates/Getting Started in API Pen-Testing - APIsec.pdf',
    },
    {
      name: 'API Security in the World of DevSecOps',
      issuer: 'APIsec University',
      issued: 'May 2026',
      file: '/certificates/API Security in the World of DevSecOps - APIsec.pdf',
    },
    {
      name: "API Security Fundamentals '25",
      issuer: 'APIsec University',
      issued: 'May 2026',
      file: '/certificates/API Security Fundamentals 2025.pdf',
    },
    {
      name: 'Security for Developers',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/Security for developers - Snyk.pdf',
    },
    {
      name: 'OWASP Top 10',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/OWASP Top 10 - Snyk.pdf',
    },
    {
      name: 'OWASP API Security Top 10',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/OWASP API Security Top 10 - Snyk.pdf',
    },
    {
      name: 'OWASP Top 10 LLM and GenAI 2024',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/OWASP Top 10 LLM and GenAI 2024 - Snyk.pdf',
    },
    {
      name: 'OWASP Top 10 Risks for Open Source Software',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/OWASP Top 10 risks for open source software - Snyk.pdf',
    },
    {
      name: 'Snyk Top 10',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/Snyk Top 10 - Snyk.pdf',
    },
    {
      name: 'Secure AI Development',
      issuer: 'Snyk',
      issued: 'May 2026',
      file: '/certificates/Secure AI Development - Snyk.pdf',
    },
    {
      name: 'LFD121: Developing Secure Software',
      issuer: 'The Linux Foundation',
      issued: 'May 2026',
      file: '/certificates/LDF121-Developing Secure Software - The Linux Foundation.pdf',
    },
    {
      name: 'LFS184: Introduction to JavaScript Security',
      issuer: 'The Linux Foundation',
      issued: 'May 2026',
      file: '/certificates/LFS184-Introduction to JavaScript Security - The Linux Foundation.pdf',
    },
    {
      name: 'LFW111: Introduction to Node.js',
      issuer: 'The Linux Foundation',
      issued: 'May 2026',
      file: '/certificates/LFW111-Introduction to NodeJS - The Linux Foundation.pdf',
    },
    {
      name: 'SKF100: Understanding the OWASP® Top 10 Security Threats',
      issuer: 'The Linux Foundation',
      issued: 'May 2026',
      file: '/certificates/SKF100-Understanding the OWASP Top 10 Security Threats - The Linux Foundation.pdf',
    },
    {
      name: 'CC Course Pre-assessment',
      issuer: 'ISC2',
      issued: 'May 2026',
      file: '/certificates/Course Certification - ISC2.pdf',
    },
  ];

  const certificateGroups = certificates.reduce((groups, certificate) => {
    let group = groups.find(({ issuer }) => issuer === certificate.issuer);

    if (!group) {
      group = { issuer: certificate.issuer, certificates: [] };
      groups.push(group);
    }

    group.certificates.push(certificate);
    return groups;
  }, []);
</script>

<template>
  <section id="certificates">
    <h2 class="mb-6 text-3xl font-semibold leading-tight">Certificates</h2>

    <div class="space-y-8">
      <section
        v-for="group in certificateGroups"
        :key="group.issuer"
        :aria-label="`${group.issuer} certificates`"
      >
        <div class="mb-4 flex items-center gap-3">
          <div
            v-if="issuerLogos[group.issuer]"
            class="flex h-10 w-10 items-center justify-center rounded-md bg-white p-1.5 ring-1 ring-gray-200 dark:ring-gray-600"
          >
            <img
              :src="issuerLogos[group.issuer]"
              alt=""
              width="28"
              height="28"
              loading="lazy"
              class="h-full w-full object-contain"
            />
          </div>
          <h3 class="text-xl font-semibold text-black dark:text-white">
            {{ group.issuer }}
          </h3>
        </div>

        <ul class="grid gap-4 md:grid-cols-2">
          <li
            v-for="certificate in group.certificates"
            :key="certificate.name"
            class="flex flex-col rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-slate-800"
          >
            <h4 class="text-lg font-bold text-black dark:text-white">
              {{ certificate.name }}
            </h4>
            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Issued {{ certificate.issued }}
            </p>

            <div
              v-if="certificate.file || certificate.verifyUrl"
              class="mt-4 flex gap-4 text-sm font-medium"
            >
              <a
                v-if="certificate.file"
                :href="certificate.file"
                target="_blank"
                rel="noopener"
                class="text-blue-600 hover:underline dark:text-blue-400"
              >
                View certificate (PDF)
              </a>
              <a
                v-if="certificate.verifyUrl"
                :href="certificate.verifyUrl"
                target="_blank"
                rel="noopener"
                class="text-blue-600 hover:underline dark:text-blue-400"
              >
                Verify
              </a>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<style scoped>
  #certificates {
    scroll-margin-top: 5rem;
  }
</style>
