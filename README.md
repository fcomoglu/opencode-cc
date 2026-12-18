# opencode-cc

opencode'un Claude Code tarzı arayüzlü yamalı kopyası (`opencode-cc.exe`). Asıl opencode kurulumu değiştirilmez.

Hedef sürüm: **opencode 2.6.1** (`@opencode/cli-windows-x64`).

## Dosyalar

| Dosya | Görevi |
|---|---|
| `opencode-cc-patch.js` | Asıl exe'den yamalı kopyayı üretir. Exe içindeki JS'i aynı uzunlukta değiştirir ve yamalanan modüllerin bytecode'unu kapatır. |
| `opencode-cc-ui.js` | Kullanıcı mesajı, araç blokları, izin penceresi, mod satırı, sağ paneldeki bakiye/harcama. Çalışma anında exe'nin yanından yüklenir. |
| `opencode-cc-status.js` | Giriş kutusunun üstündeki "✽ Meandering…" satırı. Çalışma anında yüklenir. |
| `bin/` | `opencode` → `opencode-cc.exe`, `opencode-orig` → asıl npm kurulumu kısayolları |
| `config/opencode.jsonc` | `~/.config/opencode/opencode.jsonc` kopyası. Auto mod için `deny` kuralları burada. |

## Kurulum / güncelleme sonrası yeniden yama

Açık `opencode-cc` pencerelerini kapat, sonra:

```sh
cp opencode-cc-ui.js opencode-cc-status.js bin/* ~/.local/bin/
node opencode-cc-patch.js ~/AppData/Roaming/npm/node_modules/@opencode/cli/bin/opencode.exe ~/.local/bin/opencode-cc.exe
```

Betik `pattern mismatch` / `code not found` verirse hiçbir şey yazmaz. Mevcut `opencode-cc.exe` sağlam kalır. Desenlerin yeni sürümün koduna göre güncellenmesi gerekir.

## Notlar

- Desenler derlenmiş koddaki kısaltılmış adlara bağlı. Bu adlar küçük sürümlerde bile değişebilir: 2.6.4'te fonksiyon adlarının çoğu değişti.
- Yamada `import.meta.require` Bun'ı çökertiyor. Yan dosyalar `Function` ile yükleniyor.
- Yamalı koda sonradan element eklerken `createElement` çizim sırasında çağrılmalı, yoksa "No renderer found" hatası çıkar.
- Yamalı kopya kendini güncelleyemez ("Could not detect the installation method"). Güncelleme npm üzerinden yapılır, sonra yama yeniden uygulanır.
