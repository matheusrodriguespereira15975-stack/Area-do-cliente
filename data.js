const clientsData = [
    {
        cnpj: "12345678000199",
        name: "Indústria de Móveis Silva Ltda",
        email: "contato@moveissilva.com.br",
        phone: "(11) 4002-8922",
        address: "Av. Industrial, 500, São Bernardo do Campo - SP",
        responsibles: [
            { 
                department: "Fiscal", 
                shortDept: "FISCAL",
                name: "Ana Oliveira", 
                email: "ana.fiscal@lmcontabilidade.com.br",
                description: "Responsável pela apuração de tributos e conformidade fiscal.",
                photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
                tasks: [
                    "Apuração de ICMS, PIS, COFINS e IPI;",
                    "Entrega de obrigações acessórias (SPED, DCTF);",
                    "Análise de notas fiscais e retenções;",
                    "Planejamento tributário estratégico;"
                ]
            },
            { 
                department: "Contábil", 
                shortDept: "CONTÁBIL",
                name: "Carlos Eduardo", 
                email: "carlos.contabil@lmcontabilidade.com.br",
                description: "Responsável pelas demonstrações contábeis e balanços.",
                photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
                tasks: [
                    "Classificação e conciliação contábil;",
                    "Elaboração de Balanço e DRE;",
                    "Controle do Ativo Imobilizado;",
                    "Relatórios gerenciais periódicos;"
                ]
            },
            { 
                department: "Departamento Pessoal", 
                shortDept: "DP.PESSOAL",
                name: "Valdir", 
                email: "valdir.rh@lmcontabilidade.com.br",
                description: "Responsável pela apuração da folha de pagamento e consultoria trabalhista.",
                photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
                tasks: [
                    "Admissão e demissão de empregados;",
                    "Cálculo da folha de pagamento e Pró-labore;",
                    "Emissão das guias de INSS, FGTS, PIS e IR;",
                    "Entrega das suas obrigações com o fisco;"
                ]
            },
            { 
                department: "Legalização", 
                shortDept: "LEGAL",
                name: "Ricardo Mendes", 
                email: "ricardo.legal@lmcontabilidade.com.br",
                description: "Responsável pela abertura, alteração e baixas de empresas.",
                photoUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=300&q=80",
                tasks: [
                    "Abertura e constituição de CNPJ;",
                    "Alterações contratuais e societárias;",
                    "Emissão e controle de Certidões Negativas;",
                    "Baixa e encerramento de empresas;"
                ]
            }
        ]
    }
];

// Helper to format CNPJ for display or searching
function formatCNPJ(value) {
    return value.replace(/\D/g, "")
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d)/, ".$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2");
}
