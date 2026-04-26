// Card data with all functions
const cardData = [
    {
        title: "Applications & Eligibility",
        color: "red",
        details: [
            "CCCAP eligibility (64 county variations)",
            "UPK provider enrollment",
            "Licensing application system",
            "Colorado Shines/QRIS participation application",
            "Professional development registry",
            "Early intervention referral/intake",
            "Head Start applications",
            "School district enrollment systems"
        ]
    },
    {
        title: "Service Delivery",
        color: "orange",
        details: [
            "Child care/preschool (5000+ providers)",
            "UPK classrooms (district & community)",
            "Early intervention services",
            "Home visiting programs (multiple models)",
            "Family support programs"
        ]
    },
    {
        title: "Attendance/Participation Tracking",
        color: "red",
        details: [
            "CCCAP attendance (county systems, paper, spreadsheets)",
            "UPK attendance portal",
            "Provider systems (Brightwheel, Procare, etc.)",
            "Head Start attendance tracking",
            "EI service delivery tracking"
        ]
    },
    {
        title: "Provider Business Operations",
        color: "yellow",
        details: [
            "ColoradoShines.com provider directory",
            "Individual provider websites",
            "County CCCAP capacity tracking"
        ]
    },
    {
        title: "Professional Development",
        color: "yellow",
        details: [
            "PDIS/Professional Development Registry",
            "College/university systems",
            "Training organization platforms",
            "Program-specific tracking systems"
        ]
    },
    {
        title: "Contracts & Agreements",
        color: "yellow",
        details: [
            "CCCAP provider agreements (64 variations)",
            "UPK provider contracts",
            "Licensing agreements",
            "Quality improvement grants"
        ]
    },
    {
        title: "Intermediary Administration",
        color: "red",
        details: [
            "64 county CCCAP systems",
            "20 CCB early intervention systems",
            "178 school district systems",
            "Fiscal intermediaries",
            "34 Early Childhood Councils"
        ]
    },
    {
        title: "Program Discovery & Selection",
        color: "orange",
        details: [
            "ColoradoShines.com directory",
            "County CCCAP provider lists",
            "School district websites",
            "Community resource databases",
            "EI provider networks"
        ]
    },
    {
        title: "Enrollment & Onboarding",
        color: "yellow",
        details: [
            "Individual provider systems (mostly paper)",
            "Digital platforms (Brightwheel, Procare, etc.)",
            "School district enrollment systems"
        ]
    },
    {
        title: "Payment & Billing",
        color: "red",
        details: [
            "CCCAP payment (64+ county variations)",
            "UPK payment through provider portal",
            "Early intervention billing (CCBs, Medicaid)",
            "Head Start funding systems",
            "Private pay direct to providers"
        ]
    },
    {
        title: "Child Assessment",
        color: "orange",
        details: [
            "Provider assessment systems (Teaching Strategies GOLD, etc.)",
            "Early intervention progress monitoring",
            "School district assessment systems"
        ]
    },
    {
        title: "Transitions",
        color: "yellow",
        details: [
            "Kindergarten registration (178 districts)",
            "Part C to Part B transition coordination",
            "Provider-to-provider transfers (ad hoc)"
        ]
    },
    {
        title: "Program Monitoring & Quality Assurance",
        color: "orange",
        details: [
            "Licensing inspection system",
            "Colorado Shines/QRIS quality rating (observations using ERS and CLASS tools, quality ratings, improvement plans)",
            "UPK program monitoring",
            "CCCAP county monitoring",
            "Head Start monitoring",
            "Early intervention oversight"
        ]
    },
    {
        title: "Document Management",
        color: "yellow",
        details: [
            "Licensing document system",
            "Provider file storage (varies widely)",
            "County eligibility documentation systems",
            "Background check systems (multiple)"
        ]
    },
    {
        title: "Reporting & Analytics",
        color: "orange",
        details: [
            "Program-specific reporting systems",
            "County data systems (64 variations)",
            "State data warehouse",
            "ECIDS (Early Childhood Integrated Data System)",
            "Early intervention data system",
            "Provider portal analytics"
        ]
    },
    {
        title: "Communications & Coordination",
        color: "red",
        details: [
            "Email systems (multiple sources)",
            "Provider portal notifications",
            "County communications (64 variations)",
            "Provider apps (Brightwheel, Tadpoles, etc.)",
            "Paper notices and mail",
            "100+ organizational websites",
            "Parent-teacher communications (various)"
        ]
    },
    {
        title: "Support Functions",
        color: "orange",
        details: [
            "State technical assistance",
            "County support (varies by county)",
            "Early Childhood Councils (34 organizations)",
            "Colorado Shines quality coaches and improvement support",
            "Mental health consultation",
            "Inclusion specialists",
            "Professional associations"
        ]
    },
    {
        title: "Frameworks, Resources & Information",
        color: "red",
        details: [
            "CDEC website",
            "ColoradoShines.com (quality standards, provider directory, resources)",
            "64 county websites",
            "34 ECC websites",
            "20 CCB websites",
            "178 school district websites",
            "Professional development system site",
            "Partner organization websites (50+)",
            "Provider association websites"
        ]
    },
    {
        title: "Grant Administration",
        color: "red",
        details: [
            "ECLC grants to Early Childhood Councils (34 grantees)",
            "Home visiting program grants (multiple models and grantees)",
            "Professional development and scholarship grants",
            "Quality improvement grants",
            "Facilities improvement grants",
            "Federal pass-through grants (CCDF, IDEA Part C, PDG)",
            "Partner program funding (SafeCare, Imagination Library, family resource centers, etc.)",
            "Research and evaluation grants",
            "County CCCAP funding allocations",
            "Special initiative grants"
        ]
    },
    {
        title: "System Integration & APIs",
        color: "red",
        details: [
            "Unified API layer across systems",
            "Unified integration approach",
            "Standard authentication/authorization",
            "Digital-first, paperless processes",
            "Electronic signatures and workflows",
            "Public APIs for partners",
            "Standard integrations for each connection where possible",
            "Developer portal and documentation hub"
        ]
    },
    {
        title: "Digital Services & Automation",
        color: "red",
        details: [
            "Digital-first, paperless processes",
            "Electronic signatures and document workflows",
            "Automated workflows and business process automation",
            "Self-service portals for providers and families",
            "Mobile-accessible services",
            "Automated notifications and reminders",
            "Online forms and applications",
            "Digital payment processing"
        ]
    }
];

// Program filter mappings
const programFilters = {
    upk: [
        "Applications & Eligibility",
        "Service Delivery",
        "Attendance/Participation Tracking",
        "Enrollment & Onboarding",
        "Payment & Billing",
        "Child Assessment",
        "Program Monitoring & Quality Assurance",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    cccap: [
        "Applications & Eligibility",
        "Service Delivery",
        "Attendance/Participation Tracking",
        "Payment & Billing",
        "Intermediary Administration",
        "Program Monitoring & Quality Assurance",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    shines: [
        "Applications & Eligibility",
        "Professional Development",
        "Program Monitoring & Quality Assurance",
        "Support Functions",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    ei: [
        "Applications & Eligibility",
        "Service Delivery",
        "Attendance/Participation Tracking",
        "Intermediary Administration",
        "Program Discovery & Selection",
        "Enrollment & Onboarding",
        "Payment & Billing",
        "Child Assessment",
        "Transitions",
        "Program Monitoring & Quality Assurance",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    licensing: [
        "Applications & Eligibility",
        "Program Monitoring & Quality Assurance",
        "Document Management",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    pd: [
        "Applications & Eligibility",
        "Professional Development",
        "Document Management",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    cpp: [
        "Applications & Eligibility",
        "Service Delivery",
        "Attendance/Participation Tracking",
        "Enrollment & Onboarding",
        "Payment & Billing",
        "Child Assessment",
        "Program Monitoring & Quality Assurance",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    headstart: [
        "Applications & Eligibility",
        "Service Delivery",
        "Attendance/Participation Tracking",
        "Enrollment & Onboarding",
        "Child Assessment",
        "Program Monitoring & Quality Assurance",
        "Reporting & Analytics",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ]
};

// Service filter mappings
const serviceFilters = {
    "provider-search": [
        "Program Discovery & Selection",
        "Provider Business Operations",
        "Frameworks, Resources & Information",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    "professional-matching": [
        "Professional Development",
        "Provider Business Operations",
        "Document Management",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    "digital-credentials": [
        "Applications & Eligibility",
        "Professional Development",
        "Document Management",
        "Program Monitoring & Quality Assurance",
        "System Integration & APIs",
        "Digital Services & Automation"
    ],
    "resource-hub": [
        "Frameworks, Resources & Information",
        "Support Functions",
        "Communications & Coordination",
        "System Integration & APIs",
        "Digital Services & Automation"
    ]
};

// Generate cards
function generateCards() {
    const grid = document.getElementById('cardsGrid');
    
    cardData.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.dataset.title = card.title;
        
        cardEl.innerHTML = `
            <div class="card-inner">
                <div class="card-front ${card.color}">
                    ${card.title}
                </div>
                <div class="card-back ${card.color}">
                    <h4>${card.title}</h4>
                    <ul>
                        ${card.details.map(detail => `<li>${detail}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        cardEl.addEventListener('click', () => {
            cardEl.classList.toggle('flipped');
        });
        
        grid.appendChild(cardEl);
    });
}

// Toggle collapsible sections
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const toggleIcon = document.getElementById(sectionId === 'programFilters' ? 'programToggle' : 'serviceToggle');
    
    section.classList.toggle('collapsed');
    toggleIcon.textContent = section.classList.contains('collapsed') ? '▼' : '▲';
}

// Handle filter selection
function setupFilters() {
    const allButtons = document.querySelectorAll('.filter-btn');
    
    allButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.dataset.filter;
            
            // Handle reset
            if (filterValue === 'reset') {
                allButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.card').forEach(card => {
                    card.classList.remove('dimmed');
                });
                return;
            }
            
            // Deselect all other buttons
            allButtons.forEach(btn => {
                if (btn.dataset.filter !== 'reset') {
                    btn.classList.remove('active');
                }
            });
            
            // Toggle current button
            button.classList.add('active');
            
            // Apply filter
            applyFilter(filterValue);
        });
    });
}

// Apply filter to cards
function applyFilter(filterValue) {
    const allCards = document.querySelectorAll('.card');
    
    // Get the relevant filter mapping
    let activeFilters = programFilters[filterValue] || serviceFilters[filterValue];
    
    if (!activeFilters) return;
    
    allCards.forEach(card => {
        const cardTitle = card.dataset.title;
        
        if (activeFilters.includes(cardTitle)) {
            card.classList.remove('dimmed');
        } else {
            card.classList.add('dimmed');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    generateCards();
    setupFilters();
});
