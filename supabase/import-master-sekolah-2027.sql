-- Import master 30 sekolah FLS3N SD Kecamatan Wonotirto Tahun 2027
-- Target: public.schools, mengikuti field modul admin.js
-- Jalankan di Supabase Dashboard > SQL Editor.
-- Aman dijalankan ulang: record cocok berdasarkan event_year_id + school_code akan diperbarui.

DO $$
DECLARE
  v_year_id uuid;
  rec record;
BEGIN
  SELECT id INTO v_year_id
  FROM public.event_years
  WHERE year = 2027
  ORDER BY created_at DESC
  LIMIT 1;

  IF v_year_id IS NULL THEN
    RAISE EXCEPTION 'Tahun Kegiatan 2027 belum tersedia pada tabel event_years. Buat dahulu melalui panel Admin.';
  END IF;

  FOR rec IN
    SELECT * FROM (VALUES
    ('20515158', 'UPT SD NEGERI GUNUNG GEDE 02', 'Gunung Gede', 'SUHERMAN, S.Pd.', '085743281000'),
    ('20515157', 'UPT SD NEGERI GUNUNG GEDE 03', 'Gunung Gede', 'PENI KANTHI REJEKI, S.Pd.', '085815597099'),
    ('20515156', 'UPT SD NEGERI GUNUNG GEDE 04', 'Gunung Gede', 'YULLIN KRISTIANAWATI, S.PdI', '085732318743'),
    ('20514931', 'UPT SD NEGERI KALIGRENJENG 01', 'Kaligrenjeng', 'JOKO PRAYITNO, S.Pd.SD', '085735684372'),
    ('20514930', 'UPT SD NEGERI KALIGRENJENG 02', 'Kaligrenjeng', 'DURATUL HIDAYAH, S.Ag, M.Pd.', '081333221433'),
    ('20514252', 'UPT SD NEGERI NGADIPURO 01', 'Ngadipuro', 'RETNO SUSILOWATI, S.Pd.SD', '082330762775'),
    ('20514232', 'UPT SD NEGERI NGADIPURO 03', 'Ngadipuro', 'KABUL, S.Pd.SD', '085234595179'),
    ('20514231', 'UPT SD NEGERI NGADIPURO 04', 'Ngadipuro', 'LINA DWIANA, S.Pd.', '081332974618'),
    ('20514225', 'UPT SD NEGERI NGENI 01', 'Ngeni', 'NUNIK WARTINI, S.Pd.', '085840001482'),
    ('20514224', 'UPT SD NEGERI NGENI 02', 'Ngeni', 'NUNGGAR NITIS LESTARI, S.Pd.SD', '08563635859'),
    ('20514223', 'UPT SD NEGERI NGENI 03', 'Ngeni', 'ROMELAH, S.Pd.', '085755499455'),
    ('20514221', 'UPT SD NEGERI NGENI 04', 'Ngeni', 'DIAN IKACANDRA PUSPITA, S.Pd.SD', '085645468733'),
    ('20514220', 'UPT SD NEGERI NGENI 05', 'Ngeni', 'MUNARTI, S.Pd.', '082131604632'),
    ('20514219', 'UPT SD NEGERI NGENI 06', 'Ngeni', 'RIA ISTIANI, S.Pd.SD', '085749606055'),
    ('20514218', 'UPT SD NEGERI NGENI 07', 'Ngeni', 'ENI RIANA, S.Pd.', '085649990795'),
    ('20514217', 'UPT SD NEGERI NGENI 08', 'Ngeni', 'TRIYA MANIKA PUTRA, S.Pd.', '08563553137'),
    ('20514276', 'UPT SD NEGERI PASIRAMAN 01', 'Pasiraman', 'HUSNATUL AINI, S.Pd.', '08563154313'),
    ('20514275', 'UPT SD NEGERI PASIRAMAN 02', 'Pasiraman', 'PARLIK TRI HASTUTIK, S.Pd.', '085648542269'),
    ('20514274', 'UPT SD NEGERI PASIRAMAN 03', 'Pasiraman', 'EKO PURWOKO, S.Pd.', '085234535636'),
    ('20514520', 'UPT SD NEGERI SUMBERBOTO 02', 'Sumberboto', 'YUNI WINARSIH, S.Pd.', '081555911141'),
    ('20514502', 'UPT SD NEGERI SUMBERBOTO 03', 'Sumberboto', 'VARIS PUSPITA, S.Pd.SD', '085649551400'),
    ('20514501', 'UPT SD NEGERI SUMBERBOTO 04', 'Sumberboto', 'EKO PURWOKO, S.Pd.', '085234535636'),
    ('20514500', 'UPT SD NEGERI SUMBERBOTO 05', 'Sumberboto', 'TAMBAR BARUDIN, S.Pd.SD', '081217731071'),
    ('20514609', 'UPT SD NEGERI TAMBAKREJO 01', 'Tambakrejo', 'MU''ASIS, S.Pd.', '085746197461'),
    ('20514606', 'UPT SD NEGERI TAMBAKREJO 02', 'Tambakrejo', 'DOLID ZAHROENI, S.Pd.', '085736744047'),
    ('20514373', 'UPT SD NEGERI WONOTIRTO 01', 'Wonotirto', 'MAYASAROH AZMI, S.Pd.', '085645707944'),
    ('20514388', 'UPT SD NEGERI WONOTIRTO 02', 'Wonotirto', 'PENI KANTHI REJEKI, S.Pd.', '085815597099'),
    ('20514389', 'UPT SD NEGERI WONOTIRTO 03', 'Wonotirto', 'ISTIKOMAH, S.Pd.', '085654808892'),
    ('20514403', 'UPT SD NEGERI WONOTIRTO 04', 'Wonotirto', 'RICKY ULANDA KOSTRIONO, S.Pd.', '085855942265'),
    ('20514404', 'UPT SD NEGERI WONOTIRTO 05', 'Wonotirto', 'MUKHIBATUL MILA, S.Pd.I', '085655756809')
    ) AS s(school_code, school_name, village, principal_name, phone)
  LOOP
    IF EXISTS (
      SELECT 1 FROM public.schools
      WHERE event_year_id = v_year_id AND school_code = rec.school_code
    ) THEN
      UPDATE public.schools
      SET school_name = rec.school_name,
          village = rec.village,
          principal_name = rec.principal_name,
          contact_person = rec.principal_name,
          phone = rec.phone,
          email = NULL
      WHERE event_year_id = v_year_id AND school_code = rec.school_code;
    ELSE
      INSERT INTO public.schools
        (event_year_id, school_name, school_code, village, principal_name, contact_person, phone, email)
      VALUES
        (v_year_id, rec.school_name, rec.school_code, rec.village, rec.principal_name, rec.principal_name, rec.phone, NULL);
    END IF;
  END LOOP;
END $$;

-- Verifikasi jumlah record untuk kegiatan 2027:
SELECT count(*) AS jumlah_sekolah_2027
FROM public.schools
WHERE event_year_id = (
  SELECT id FROM public.event_years WHERE year = 2027 ORDER BY created_at DESC LIMIT 1
);

-- Lihat hasil:
SELECT school_code, school_name, village, principal_name, contact_person, phone, email
FROM public.schools
WHERE event_year_id = (
  SELECT id FROM public.event_years WHERE year = 2027 ORDER BY created_at DESC LIMIT 1
)
ORDER BY school_name;
