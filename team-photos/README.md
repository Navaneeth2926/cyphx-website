# CYPHX Team Photos Folder

Drop your real team photos into this folder (`website/team-photos/`) whenever they are ready. Until then, the website shows clean initials placeholder cards for each member with no broken images.

## Member & Leader Photos

Recommended size: square (`1:1`, e.g., `600×600 px` or larger). Formats: `.jpg`, `.jpeg`, `.png`, or `.webp`.

| Member | Suggested filename | Initials shown now |
| :--- | :--- | :--- |
| Noah Cherian Jacob *(Team Leader)* | `noah-cherian-jacob.jpg` | `NCJ` |
| Navaneeth Thushar | `navaneeth-thushar.jpg` | `NT` |
| Abhijith Santhosh | `abhijith-santhosh.jpg` | `AS` |
| Adithyakrishnan PK | `adithyakrishnan-pk.jpg` | `AP` |
| Amina Sidhyc | `amina-sidhyc.jpg` | `AS` |
| Abin Abraham | `abin-abraham.jpg` | `AA` |
| Albin Jojo | `albin-jojo.jpg` | `AJ` |
| Niz Maria Roy | `niz-maria-roy.jpg` | `NR` |
| Mohith M Nair | `mohith-m-nair.jpg` | `MN` |
| Sourav M Nair | `sourav-m-nair.jpg` | `SN` |

## Optional Extra Photos

- **Work-in-action photos (`Team in Action`)**: `work-1.jpg`, `work-2.jpg`, `work-3.jpg`, `work-4.jpg` (`16:10` landscape recommended)
- **Whole team group photo (`Whole Team`)**: `group-photo.jpg` (`16:8` wide landscape recommended)

## How to Enable a Photo

After copying a photo file into this folder, open `website/data.js` and set that person's `photo` field (for example):

```js
photo: "team-photos/noah-cherian-jacob.jpg",
```

If a `photo` path is left empty (`""`) or the file cannot be loaded yet, the site automatically falls back to the member's initials card.
