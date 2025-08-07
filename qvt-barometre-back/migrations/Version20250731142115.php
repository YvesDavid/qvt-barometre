<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20250731142115 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Ajout des relations et migration des colonnes legacy vers FK';
    }

    public function up(Schema $schema): void
    {
        // --- ANSWER ---
        if ($schema->hasTable('answer')) {
            $answer = $schema->getTable('answer');

            // Ajout de question_id
            if (!$answer->hasColumn('question_id')) {
                $this->addSql('ALTER TABLE answer ADD question_id INT NOT NULL');
                $this->addSql('ALTER TABLE answer ADD CONSTRAINT FK_DADD4A251E27F6BF FOREIGN KEY (question_id) REFERENCES question (id)');
                $this->addSql('CREATE INDEX IDX_DADD4A251E27F6BF ON answer (question_id)');
            }

            // Ajout de user_id
            if (!$answer->hasColumn('user_id')) {
                $this->addSql('ALTER TABLE answer ADD user_id INT NOT NULL');
                $this->addSql('ALTER TABLE answer ADD CONSTRAINT FK_DADD4A25A76ED395 FOREIGN KEY (user_id) REFERENCES `user` (id)');
                $this->addSql('CREATE INDEX IDX_DADD4A25A76ED395 ON answer (user_id)');
            }

            // Suppression des anciennes colonnes si elles existent
            if ($answer->hasColumn('question')) {
                $this->addSql('ALTER TABLE answer DROP COLUMN question');
            }
            if ($answer->hasColumn('user_answer')) {
                $this->addSql('ALTER TABLE answer DROP COLUMN user_answer');
            }

            // Modification du type de value
            $this->addSql('ALTER TABLE answer CHANGE value value LONGTEXT DEFAULT NULL');
        }

        // --- QUESTION ---
        if ($schema->hasTable('question')) {
            $question = $schema->getTable('question');

            // Ajout de survey_id
            if (!$question->hasColumn('survey_id')) {
                $this->addSql('ALTER TABLE question ADD survey_id INT NOT NULL');
                $this->addSql('ALTER TABLE question ADD CONSTRAINT FK_B6F7494EB3FE509D FOREIGN KEY (survey_id) REFERENCES survey (id)');
                $this->addSql('CREATE INDEX IDX_B6F7494EB3FE509D ON question (survey_id)');
            }

            // Ajout de options JSON
            if (!$question->hasColumn('options')) {
                $this->addSql("ALTER TABLE question ADD options JSON NOT NULL COMMENT '(DC2Type:json)'");
            }

            // Suppression de l’ancienne colonne survey
            if ($question->hasColumn('survey')) {
                $this->addSql('ALTER TABLE question DROP COLUMN survey');
            }

            // Changement de type
            $this->addSql('ALTER TABLE question CHANGE text text LONGTEXT NOT NULL');
            $this->addSql('ALTER TABLE question CHANGE type type VARCHAR(50) NOT NULL');
        }

        // --- SURVEY ---
        if ($schema->hasTable('survey')) {
            $survey = $schema->getTable('survey');

            // Ajout de created_by_id
            if (!$survey->hasColumn('created_by_id')) {
                $this->addSql('ALTER TABLE survey ADD created_by_id INT NOT NULL');
                $this->addSql('ALTER TABLE survey ADD CONSTRAINT FK_AD5F9BFCB03A8386 FOREIGN KEY (created_by_id) REFERENCES `user` (id)');
                $this->addSql('CREATE INDEX IDX_AD5F9BFCB03A8386 ON survey (created_by_id)');
            }

            // Suppression de l’ancienne colonne created_by
            if ($survey->hasColumn('created_by')) {
                $this->addSql('ALTER TABLE survey DROP COLUMN created_by');
            }

            // Changement de type de description
            $this->addSql('ALTER TABLE survey CHANGE description description LONGTEXT DEFAULT NULL');
        }
    }

    public function down(Schema $schema): void
    {
        // Ici, vous pouvez inverser chaque opération si nécessaire.
        // Pour garder cet exemple simple, on ne met pas la logique down()
        // car la remise en arrière des FK et colonnes legacy est généralement manuelle.
    }
}
