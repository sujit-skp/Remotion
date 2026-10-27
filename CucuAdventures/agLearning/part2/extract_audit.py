import subprocess, os

times = [
  (5, "325s_pip_bumble"),
  (15, "335s_barnaby_walk"),
  (25, "345s_barnaby_tap"),
  (45, "365s_pip_peek"),
  (55, "375s_wolf_fluff"),
  (75, "395s_sneeze1"),
  (85, "405s_pip_wig"),
  (95, "415s_pip_run"),
  (105, "425s_straw_field"),
  (115, "435s_woods_intro"),
  (125, "445s_scooter_puddles"),
  (138, "458s_puddles_jam"),
  (150, "470s_pip_tumble"),
  (160, "480s_pip_puddles"),
  (185, "505s_penny_rhyme"),
  (205, "525s_barnaby_woods"),
  (220, "540s_feathers"),
  (240, "560s_barnaby_knock"),
  (255, "575s_barnaby_sneeze_prep"),
  (275, "595s_sneeze2_blast"),
  (290, "610s_scooter_jam_crowns"),
  (305, "625s_pigs_run_hill")
]

out_dir = "C:/Users/Sujit Prasad/Documents/Remotion/CucuAdventures/agLearning/part2/audit_stills"
os.makedirs(out_dir, exist_ok=True)
mp4 = "C:/Users/Sujit Prasad/Documents/Remotion/CucuAdventures/agLearning/ThreeLittlePigs-Part2-4K.mp4"

for sec, name in times:
    out = f"{out_dir}/{name}.jpg"
    cmd = ["ffmpeg", "-y", "-ss", str(sec), "-i", mp4, "-vframes", "1", out]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print("Done extracting audit stills!")
