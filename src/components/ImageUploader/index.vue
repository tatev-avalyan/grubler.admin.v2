<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      label="add"
      :multiple="Number(max) !== 1"
      style="display: none"
      accept="image/*"
      @change="handleChange"
    />

    <div class="iu-preview">
      <image-item
        v-for="image of images"
        :key="image.id"
        :value="image"
        :single="Number(max) === 1"
        @remove="removeImage"
        @primary="updatePrimaryImage"
        @dragstart="dragStart"
        @drop="drop"
      />
      <div
        v-if="max !== 1 || images.length !== 1"
        class="iu-add-button"
        @click="addImage"
      >
        +
      </div>
    </div>
  </div>
</template>

<script>
import ImageItem from "./image-item";

export default {
  name: "ImageUploader",
  components: {
    ImageItem
  },
  props: {
    initial: {
      value: [Array, Object],
      default() {
        return [];
      }
    },
    max: {
      type: Number,
      default() {
        return 30;
      }
    }
  },
  data() {
    return {
      images: [],
      id: 1000000,
      swap: {
        from: null,
        to: null
      }
    };
  },
  watch: {
    initial: function() {
      let temp = Array.isArray(this.initial) ? this.initial : [this.initial];

      if (temp.length <= this.max) {
        // remove images without src field
        temp = temp.filter(item => {
          if (item) return item.src ? item.src : item.thumbnail;
        });

        // normalize objects
        this.images = temp.map(item => {
          if (!item.id) {
            item.id = this.id;
            this.id += ~~(Math.random() * 100);
          }

          if (!item.alt) {
            item.alt = "";
          }

          if (!item.isPrimary) {
            item.isPrimary = false;
          }

          if (!item.source) {
            item.source = "external";
          }

          return item;
        });
      }
    }
  },
  mounted() {},
  methods: {
    addImage() {
      this.$refs["fileInput"].click();
    },
    handleChange() {
      const files = this.$refs["fileInput"].files;

      const sumCount = this.images.length + files.length;

      if (sumCount <= Number(this.max)) {
        for (let i = 0; i < files.length; i++) {
          const file = files[i];

          const reader = new FileReader();

          const that = this;

          reader.onload = function(e) {
            const data = e.currentTarget.result;

            that.images.push({
              src: data,
              id: that.id,
              isPrimary: false,
              source: "internal",
              alt: "",
              file
            });

            that.id += ~~(Math.random() * 100);

            if (i === files.length - 1) {
              that.$emit("change", that.images, "added");
            }
          };

          reader.readAsDataURL(file);
        }
      }
    },
    removeImage(id) {
      const image = this.images.find(image => image.id === id);

      const isRemovingImagePrimary = image && image.isPrimary;

      this.images = this.images.filter(image => image.id !== id);

      if (isRemovingImagePrimary && this.images.length > 0) {
        this.images[0].isPrimary = true;
      }

      this.$emit("change", this.images, "removed");
    },
    updatePrimaryImage(id) {
      this.images.forEach((image, index) => {
        image.isPrimary = image.id === id;

        if (image.id === id) {
          this.swapItems(index, 0);
        }
      });

      this.$emit("change", this.images, "primaryImageUpdated");
    },
    dragStart(id) {
      this.swap.from = id;
      this.swap.to = null;
    },
    drop(id) {
      this.swap.to = id;

      this.swapItems();
    },
    swapItems(from = null, to = null) {
      const fromIndex =
        from !== null
          ? from
          : this.images.findIndex(item => item.id === this.swap.from);
      const toIndex =
        to !== null
          ? to
          : this.images.findIndex(item => item.id === this.swap.to);

      if (from == null && to == null && (fromIndex === 0 || toIndex === 0)) {
        return;
      }

      const newList = [];
      const item = this.images[fromIndex];

      this.images = this.images.filter((it, i) => i !== fromIndex);

      for (let i = 0; i < this.images.length + 1; i++) {
        const image = this.images[i];

        if (i === toIndex) {
          newList.push(item);
        }

        if (image) {
          newList.push(image);
        }
      }

      this.images = newList;
    }
  }
};
</script>

<style>
.iu-preview {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.iu-add-button {
  color: #959595;
  width: 200px;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 10px 3px #ccc;
  border-radius: 0.5rem;
  font-size: 72px;
  cursor: pointer;
  transition: all 0.3s;
  margin: 0.5rem;
}

.iu-add-button:hover {
  box-shadow: 0 0 25px 3px #ccc;
  color: #888;
}
</style>
