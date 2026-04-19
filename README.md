# Kelime Arenasi

Tarayicida calisan, iki takimli ve sureye dayali bir kelime anlatma oyunu.
Takimlar sirasiyla tur oynar, dogru bilinen her kelime +1 puan getirir. Hedef puana ilk ulasan takim oyunu kazanir.

## Oyun Ozeti

- Oyun iki takim ile oynanir (Takim A ve Takim B).
- Her turda tek bir takim aktiftir ve geri sayim baslar.
- Aktif takim oyuncusu ekrandaki kelimeyi anlatir.
- Dogru butonu ile puan kazanilir, Pas butonu ile yeni kelimeye gecilir.
- Tur suresi bitince sira diger takima gecer.
- Hedef puana ulasan takimda oyun biter ve kazanan ekranda gosterilir.

## Ozellikler

- Takim isimlerini ozellestirme
- Tur suresi ayari (20-180 saniye)
- Hedef puan ayari (3-50 puan)
- Kategori secimi:
	- Genel
	- Yiyecek
	- Teknoloji
	- Doga
	- Spor
- Zorluk seviyesi secimi:
	- Kolay (kisa kelimeler)
	- Orta (orta uzunlukta kelimeler)
	- Zor (uzun kelimeler)
	- Karisik
- Hiz modu (son saniyelerde gorsel hizlanma etkileri)
- Turu manuel bitirme
- Sureyi durdur/devam ettir
- Ayni kelimenin arka arkaya gelmesini azaltan kelime secim mantigi
- Responsive (mobil ve masaustu uyumlu) arayuz

## Kullanilan Teknolojiler

- HTML5
	- Semantik sayfa yapisi ve oyun panelleri
- CSS3
	- Ozel degiskenler (CSS variables)
	- Gradient ve blur tabanli modern arka plan
	- Animasyonlar (rise, pulse)
	- Responsive tasarim (media query)
- JavaScript (Vanilla JS)
	- Oyun durumu yonetimi (state)
	- Zamanlayici ve tur kontrolu
	- Kelime havuzu filtreleme (kategori/zorluk)
	- DOM manipulasyonu ve event yonetimi
- Google Fonts
	- Space Grotesk
	- DM Serif Display

## Proje Yapisi

```text
KelimeOyunuKulakl-k/
	index.html     -> Arayuz ve oyun bolumleri
	styles.css     -> Tasarim, animasyon, responsive kurallar
	script.js      -> Oyun mantigi ve etkileşimler
	README.md      -> Proje dokumantasyonu
```

## Calistirma

Bu proje statik bir web projesidir, ekstra kurulum gerektirmez.

1. Klasoru acin.
2. index.html dosyasini tarayicida acin.

Alternatif olarak bir lokal sunucu da kullanabilirsiniz (opsiyonel):

- VS Code Live Server
- Python ile: `python -m http.server`

Sonrasinda tarayicida ilgili adresi acarak oyunu oynayabilirsiniz.

## Oynanis Akisi

1. Takim isimlerini, tur suresini, hedef puani, kategoriyi ve zorlugu secin.
2. Oyunu Baslat butonuna basin.
3. Aktif takim kelimeyi anlatir:
	 - Dogru: +1 puan
	 - Pas: yeni kelime
4. Tur bitince sira diger takima gecer.
5. Hedef puana ulasan takim kazanan olur.
6. Yeniden Baslat ile skor sifirlanip yeni oyuna gecilir.

## Teknik Notlar

- Kelimeler script.js icindeki wordBank objesinde kategori bazli tutulur.
- Zorluk secimi, kelime uzunluguna gore filtreleme yapar.
- Uygun sayida kelime bulunamazsa kategori havuzunun tamami kullanilir.
- Kullanilan kelimeler takip edilir; havuz bitince tekrar doldurulur.
- Hiz modu acikken, sure azaldikca zamanlayici ve kelime kartinda gorsel vurgu artar.

## Gelistirme Fikirleri

- Kelime verisini JSON/API kaynagindan almak
- Takim/oyun istatistiklerini localStorage ile saklamak
- Ses efektleri ve geri sayim sesi eklemek
- 3+ takim destegi
- Online cok oyunculu mod

## Lisans

Su anda lisans bilgisi tanimli degil. Istersen bu projeye MIT lisansi ekleyebilirsin.