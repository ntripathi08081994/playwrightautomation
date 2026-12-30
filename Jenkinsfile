
pipeline {
    agent any

    parameters {
        choice(
            name: 'Script',
            choices: [
                'regression',
                'webTests',
                'APITests',
                'SafariNewConfig',
                'GenerateAllureReport',
                'CleanAllureResults',
                'CleanAllureReport'
                'cucumber:regression',
                'cucumber:validations',
                'cucumber:all'
            ],
            description: 'Select npm script to execute'
        )
    }

    triggers {
        cron('0 9 * * *')
    }

    environment {
        PATH = "/usr/local/bin:${env.PATH}"
    }

    stages {

        stage('Checkout GitHub') {
            steps {
                echo 'Pulling latest code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Clean Previous Results') {
            steps {
                sh '''
                    rm -rf allure-results
                    mkdir -p allure-results
                '''
            }
        }

        stage('Execute Selected Script') {
            steps {
                echo "Executing npm script: ${params.Script}"
                sh 'npm run "${Script}"'
            }
        }

        stage('Generate HTML Report') {
            when {
                expression {
                    return params.Script in [
                        'regression',
                        'webTests',
                        'APITests',
                        'SafariNewConfig'
                    ]
                }
            }
            steps {
                sh 'npm run GenerateAllureReport'
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {

                    def resultExists = sh(
                        script: "find allure-results -name '*-result.json' -print -quit | grep -q .",
                        returnStatus: true
                    ) == 0

                    if (resultExists) {
                        allure(
                            includeProperties: false,
                            jdk: '',
                            results: [[path: 'allure-results']]
                        )

                        sh '''
                            zip -r allure-results.zip allure-results
                        '''

                        archiveArtifacts(
                            artifacts: 'allure-results.zip',
                            allowEmptyArchive: true
                        )
                    }
                }

                if (fileExists('allure-report/index.html')) {
                    sh 'zip -r allure-report.zip allure-report'

                    archiveArtifacts(
                        artifacts: 'allure-report.zip',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}
