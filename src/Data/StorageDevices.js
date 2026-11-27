// Storage devices and services, with what each is best for.
// Format: "slug|Name|Category|Brief|Best for"
const raw = `
hdd|Hard Disk Drive (HDD)|Internal|Spinning magnetic platters read by an arm that moves across them.|Cheap, large storage for files and backups
ssd|SATA SSD|Internal|Flash memory with no moving parts, in a 2.5-inch case.|Faster boot and app loads on older PCs
nvme|NVMe M.2 SSD|Internal|A stick of flash memory that talks to the CPU directly over PCIe.|The fastest storage for the OS, games and dev work
sshd|Hybrid Drive (SSHD)|Internal|A hard drive with a small flash cache for the files you use most.|A cheap speed boost over a plain hard drive
emmc|eMMC|Internal|Flash memory soldered straight onto the board.|Budget laptops, phones and single-board computers
usb|USB Flash Drive|Portable|A small flash drive that plugs into a USB port.|Moving files and bootable installers
sd|SD Card|Portable|A thin flash card with a lock switch on the side.|Cameras, drones and handheld consoles
microsd|microSD Card|Portable|A fingernail-sized version of the SD card.|Phones, action cameras and Raspberry Pi
cfexpress|CFexpress Card|Portable|A fast, rugged memory card built on PCIe.|8K video and burst photos on pro cameras
ext-hdd|External Hard Drive|Portable|A hard drive in its own case with a USB cable.|Large, cheap backups you can unplug
ext-ssd|Portable SSD|Portable|A pocket-sized SSD over USB-C.|Fast transfers and editing video on the go
nas|Network Attached Storage (NAS)|Network|A box of drives on your home or office network that every device can reach.|Shared files, media streaming and automatic backups
san|Storage Area Network (SAN)|Network|A separate, fast network that gives servers block-level storage.|Databases and virtual machines in data centers
das|Direct Attached Storage (DAS)|Server|A box of drives plugged straight into one computer.|Extra space for a single workstation or server
raid|RAID Array|Server|Several drives combined into one for speed, safety or both.|Surviving a drive failure without losing data
tape|Tape Drive (LTO)|Archive|Magnetic tape cartridges that are read from start to end.|Long-term, low-cost archives
optical|Optical Disc|Archive|A CD, DVD or Blu-ray read by a laser.|Media distribution and write-once archives
object|Object Storage|Cloud|Files kept as objects with metadata in buckets, like Amazon S3.|Images, backups and data lakes at any scale
block|Block Storage|Cloud|Virtual disks attached to cloud servers, like AWS EBS.|Cloud server disks and databases
file|Cloud File Storage|Cloud|A shared file system in the cloud, like AWS EFS.|Files shared across many cloud servers
drive|Cloud Drive|Cloud|Folders synced to the cloud, like Google Drive or Dropbox.|Personal files on every device
floppy|Floppy Disk|Legacy|A thin magnetic disk in a plastic shell that holds 1.44 MB.|Old machines, and the reason for the save icon
`;

const devices = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, category, brief, bestFor] = line.split("|");
    return { slug, name, category, brief, bestFor };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const categories = ["All", ...new Set(devices.map((d) => d.category).sort())];

export default devices;
