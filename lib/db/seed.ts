import fs from 'fs';
import path from 'path';
import { getDbPool, query } from './index';
import { BIBLE_BOOKS } from '../bible/books-metadata';

async function seed() {
  console.log('--- GraceAI Database Seeding Starting ---');
  const pool = getDbPool();

  try {
    // 1. Seed Translations
    console.log('Seeding Bible translations...');
    await query(`
      INSERT INTO bible_translations (id, name, language, license, is_public_domain)
      VALUES 
        ('WEB', 'World English Bible', 'en', 'Public Domain', true),
        ('KJV', 'King James Version', 'en', 'Public Domain', true)
      ON CONFLICT (id) DO NOTHING;
    `);

    // 2. Seed Books
    console.log('Seeding 66 Bible books metadata...');
    for (const b of BIBLE_BOOKS) {
      await query(`
        INSERT INTO bible_books (book_order, name, testament, abbreviation, total_chapters)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (book_order) DO UPDATE 
        SET name = EXCLUDED.name, testament = EXCLUDED.testament, total_chapters = EXCLUDED.total_chapters;
      `, [b.order, b.name, b.testament, b.abbreviation, b.totalChapters]);
    }

    // 3. Seed Bible Verses
    console.log('Seeding curated WEB verses...');
    const versesPath = path.join(process.cwd(), 'data', 'bible', 'web-seed.json');
    if (fs.existsSync(versesPath)) {
      const verses = JSON.parse(fs.readFileSync(versesPath, 'utf-8'));
      for (const v of verses) {
        await query(`
          INSERT INTO bible_verses (translation, book, chapter, verse, text, tsv)
          VALUES ('WEB', $1, $2, $3, $4, to_tsvector('english', $4))
          ON CONFLICT (translation, book, chapter, verse) 
          DO UPDATE SET text = EXCLUDED.text, tsv = to_tsvector('english', EXCLUDED.text);
        `, [v.book, v.chapter, v.verse, v.text]);
      }
      console.log(`Seeded ${verses.length} Scripture verses.`);
    }

    // 4. Seed Theology Documents
    console.log('Seeding multi-denominational theology notes...');
    const theologyPath = path.join(process.cwd(), 'data', 'theology', 'denominational-notes.json');
    if (fs.existsSync(theologyPath)) {
      const docs = JSON.parse(fs.readFileSync(theologyPath, 'utf-8'));
      for (const d of docs) {
        await query(`
          INSERT INTO theology_documents (tradition, topic, source, reference, content, tsv)
          VALUES ($1, $2, $3, $4, $5, to_tsvector('english', $2 || ' ' || $5));
        `, [d.tradition, d.topic, d.source, d.reference, d.content]);
      }
      console.log(`Seeded ${docs.length} theological documents.`);
    }

    // 5. Seed Daily Reflections
    console.log('Seeding daily reflections...');
    const dailyPath = path.join(process.cwd(), 'data', 'daily', 'reflections.json');
    if (fs.existsSync(dailyPath)) {
      const reflections = JSON.parse(fs.readFileSync(dailyPath, 'utf-8'));
      for (const r of reflections) {
        await query(`
          INSERT INTO daily_reflections (date, scripture_passage, scripture_text, reflection, consider_question, prayer, take_action)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (date) DO UPDATE 
          SET scripture_passage = EXCLUDED.scripture_passage,
              scripture_text = EXCLUDED.scripture_text,
              reflection = EXCLUDED.reflection,
              consider_question = EXCLUDED.consider_question,
              prayer = EXCLUDED.prayer,
              take_action = EXCLUDED.take_action;
        `, [r.date, r.scripturePassage, r.scriptureText, r.reflection, r.considerQuestion, r.prayer, r.takeAction]);
      }
      console.log(`Seeded ${reflections.length} daily reflections.`);
    }

    // 6. Seed Curated Study Plans & Sessions
    console.log('Seeding curated Bible study plans...');
    const planId = 'plan-faith-7day';
    await query(`
      INSERT INTO study_plans (id, title, description, duration_days, topic, tradition, is_curated)
      VALUES ($1, '7-Day Journey of Faith', 'Discover what biblical faith means through Abraham, Hebrews 11, and the teachings of Jesus.', 7, 'Faith', 'General Christian', true)
      ON CONFLICT (id) DO NOTHING;
    `, [planId]);

    const sessions = [
      {
        day: 1,
        title: 'The Nature of Faith',
        scriptureRef: 'Hebrews 11:1-6',
        scriptureText: 'Now faith is the assurance of things hoped for, proof of things not seen...',
        contextNotes: 'The author of Hebrews writes to encourage believers facing persecution and doubt, reminding them that faith anchors the soul.',
        keyIdeas: ['Faith is confidence in God\'s character', 'Faith perceives what physical sight cannot', 'Without faith it is impossible to please God'],
        questions: ['What does assurance mean in your daily walk?', 'Where is it easiest for you to doubt God\'s presence?'],
        application: 'Surrender one situation where you are demanding immediate physical certainty, asking God for spiritual trust instead.',
        prayer: 'Lord, give me faith that clings to Your promises even when circumstances are obscure. Help my unbelief. Amen.'
      },
      {
        day: 2,
        title: 'Walking by Faith, Not by Sight',
        scriptureRef: '2 Corinthians 5:7',
        scriptureText: 'For we walk by faith, not by sight.',
        contextNotes: 'Paul contrasts our temporary earthly tent with eternal glory, calling believers to steady obedience rather than reactionary panic.',
        keyIdeas: ['Sight is driven by visible circumstances', 'Faith is driven by God\'s eternal reality', 'Walking implies daily continuous steps'],
        questions: ['How did you make your most recent significant decision—by sight or by faith?'],
        application: 'Before making any big decision today, pause and pray for God\'s wisdom.',
        prayer: 'Holy Spirit, guide my steps today. Help me walk steadily in the light of Your Word rather than the shifting opinions of this world. Amen.'
      }
    ];

    for (const s of sessions) {
      await query(`
        INSERT INTO study_sessions (plan_id, day_number, title, scripture_ref, scripture_text, context_notes, key_ideas, reflection_questions, application, prayer)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT (plan_id, day_number) DO UPDATE
        SET title = EXCLUDED.title, context_notes = EXCLUDED.context_notes, application = EXCLUDED.application;
      `, [planId, s.day, s.title, s.scriptureRef, s.scriptureText, s.contextNotes, s.keyIdeas, s.questions, s.application, s.prayer]);
    }

    // 7. Seed Default Guest User & Theology Profile
    console.log('Seeding default guest user...');
    await query(`
      INSERT INTO users (id, email, display_name)
      VALUES ('guest-user', 'guest@graceai.app', 'Pilgrim')
      ON CONFLICT (id) DO NOTHING;
    `);

    await query(`
      INSERT INTO theology_profiles (user_id, tradition, secondary_preferences, show_denominational_differences, preferred_bible_translation, theological_response_style)
      VALUES ('guest-user', 'General Christian', '{}', true, 'WEB', 'balanced')
      ON CONFLICT (user_id) DO NOTHING;
    `);

    console.log('--- GraceAI Database Seeding Complete! ---');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  seed();
}
